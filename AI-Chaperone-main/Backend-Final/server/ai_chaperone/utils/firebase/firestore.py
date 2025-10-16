from rest_framework import status

import json
from datetime import datetime

from firebase_admin import firestore
from google.cloud.firestore_v1.collection import CollectionReference
from google.cloud.firestore_v1.base_query import FieldFilter
from google.cloud.firestore_v1.document import DocumentReference
from google.cloud.firestore_v1.base_document import DocumentSnapshot
from google.cloud.firestore import Client

from ..exception import MsgException

class FirestoreInstance:
    __instance: Client = None

    def __new__(cls):
        if cls.__instance is None:
            cls.__instance = firestore.client()
        return cls.__instance

class FirestoreUtil:
    '''
    Util class for Firestore Access
    '''
    def __init__(self):
        self.__db = FirestoreInstance()
        self.__users = self.__db.collection("users")
    
    def validate_user_role(self, email: str, role: str) -> str:
        query = self.__users.where(filter=FieldFilter("email", "==", email))
        docs = query.get()
        if len(docs) == 0:
            raise MsgException(
                "Invalid User!!",
                "User not found!! Please register!!",
                status.HTTP_400_BAD_REQUEST
            )
        user_role = None
        for doc in docs:
            user_data = doc.to_dict()
            user_role = user_data.get("role", None)
        if(user_role != role):
            raise MsgException(
                "Invalid Login!!",
                "User role doesn't match!! Please login from proper interface.",
                status.HTTP_406_NOT_ACCEPTABLE
            )
        return True
    def fetch_user_data(self, uid: str, send_ref: bool = False):
        """Fetch User data from Firestore

        Args:
            uid (str): User ID (for reference)
            send_ref (bool, optional): Boolean value for sending Doc reference or Data only; Set this to True in case of any updates required. Defaults to False.

        Returns:
            DocumentSnapshot | dict: Doc reference | Data retrieved from Firestore
        """
        ref = self.__users.document(uid).get()
        return ref if send_ref else ref.to_dict()
    
    def fetch_data(self, doc_id: str, collection: str, send_ref: bool = False) -> DocumentReference | dict:
        """Fetch data from Firestore

        Args:
            doc_id (str): Document ID (for reference)
            collection (str): Collection path ( must be in odd values)
            send_ref (bool, optional): Boolean value for sending Doc reference or Data only; Set this to True in case of any updates required. Defaults to False.

        Returns:
            DocumentReference | dict: Doc reference | Data retrieved from Firestore
        """
        ref = self.__db.collection(collection).document(doc_id)
        return ref if send_ref else ref.get().to_dict()
    
    def fetch_email_by_username(self, username: str) -> str:
        """Fetch Email from Database based on provided username

        Args:
            username (str): Username to be searched for

        Raises:
            MsgException: In case Username is not found

        Returns:
            email: Email found
        """
        query = self.__users.where(filter=FieldFilter("username", "==", username))
        docs = query.get()
        email = None
        
        for doc in docs:
            user_data = doc.to_dict()
            email = user_data["email"]
        
        if(email == None):
            raise MsgException(
                "User not found!!",
                "Given username doesn't match to any user. Please check and try again!!",
                status.HTTP_400_BAD_REQUEST
            )
        return email
    
    def fetch_user_data_by_user_id(self, user_id: int, org_id: int, send_ref_id: bool = False) -> dict[str, object] | str:
        '''
        Fetch user data by User ID and Organization ID; Use this to fetch UID from user ID as well. 
        '''
        query = self.__users.where(filter=FieldFilter("user_id", "==", user_id)).where(filter=FieldFilter("organization", "==", org_id))
        docs = query.get()
        user_data = None
        doc_id = None
        
        for doc in docs:
            user_data = doc.to_dict()
            doc_id = doc.id
        
        return doc_id if send_ref_id else user_data
    
    def fetch_org_id_from_user_id(self, uid: str) -> int:
        user_data = self.fetch_user_data(uid)
        org_id = user_data.get("organization", None)
        return org_id

    def fetch_profile_data(self, uid: str) -> dict[str, object]:
        '''
        Fetch any and all data regarding User Profile from UID.
        '''
        data = {}

        ## Get basic User Data
        doc = self.fetch_user_data(uid)
        data.update(doc)

        role = data["role"]
        org_id = data.get("organization", None)
        plan_id = str(data.get("plan_id", None))

        ## Role-based Data Retrieval.
        if(role == "Patient"):
            # Fetch Doctor name
            doctor_id = data.get("doctor_id", None)
            data["doctor_name"] = "Not Assigned"
            if(doctor_id != None):
                doctor_data = self.fetch_user_data_by_user_id(doctor_id, org_id)
                data["doctor_name"] = doctor_data["name"]

            # Fetch Guardian Name
            guardian_id = data.get("guardian_id", None)
            data["guardian_name"] = "Not Assigned"
            if(guardian_id != None):
                guardian_data = self.fetch_user_data_by_user_id(guardian_id, org_id)
                data["guardian_name"] = guardian_data["name"]
        
        else:
            # Fetch Reporting-To details
            reporting_to = data.get("reporting_to", None)
            data["reporting_to"] = "None"
            if(reporting_to != None):
                reporting_to_data = self.fetch_user_data_by_user_id(reporting_to, org_id)
                data["reporting_to"] = reporting_to_data["name"]
            
        # Fetch Org Details In case user belongs to an organization
        if(org_id != None):
            org_details = self.fetch_data(str(org_id), "organizations")
            data["org_name"] = org_details["name"]
            plan_id = str(org_details["plan_id"])
        else: 
            data["org_name"] = "None"

        # Fetch Plan Details
        plan_uid = "plan-"+plan_id
        plan_details = self.fetch_data(plan_uid, "plans")
        data["plan"] = plan_details

        return data
    
    def fetch_patient_details(self, patient_ids: list[int], org_id: int) -> list[dict[str, object]]:
        """Fetch a short version of patient data from Firestore

        Args:
            patient_ids (list[int]): A list of Patient IDs
            org_id (int): Organization ID

        Returns:
            list[dict[str, Any]]: List of patient data collected from Firebase
        """
        data = []

        ## Fetch data from Firestore
        query = self.__users.where(filter=FieldFilter("user_id", "in", patient_ids)).where(filter=FieldFilter("organization", "==", org_id))
        docs = query.get()
        
        for doc in docs:
            user_data = doc.to_dict()
            reqd_data = {
                'name': user_data["name"],
                'age': user_data['age'],
                'disease_state': user_data["disease_state"],
                'gender': user_data["gender"],
                "user_id": user_data["user_id"]
            }
            data.append(reqd_data)
        
        return data
    
    def insert_data(self, collection: str, doc_id: str | None, data: dict[str, object]) -> bool:
        '''
        To insert data to Firebase.

        Parameters
        ----------
        collection : str
            Collection path to which the data will be added. Note: The collection path must be in odd numbers; or else an Exception will be thrown.
        doc_id : str | None
            Document ID; Send one if you want your document to be named specifically. or else send None.
        data : dict[str, Any]
            Data to be inserted into Database.
        '''
        coll = self.__db.collection(collection)
        if doc_id is not None:
            doc_ref = coll.document(doc_id)
        else:
            doc_ref = coll.document()
        
        doc_ref.set(data, merge=True)
        return True
    
    def batch_insert_data(self, collection: str, doc_ids: list[str] | None, data: list[dict[str, object]]) -> bool:
        batch_ref = self.__db.batch()
        coll = self.__db.collection(collection)

        length = len(data)

        for i in range(length):
            doc_id = doc_ids[i] if doc_ids is not None else None
            if doc_id is not None:
                doc_ref = coll.document(doc_id)
            else:
                doc_ref = coll.document()
            
            batch_ref.set(doc_ref, data[i], merge=True)
        batch_ref.commit()

        return True

    
    def fetch_medical_details(self, uid: str, patient_id: int, org_id: int, stats: bool = False) -> dict[str, object]:
        ## Fetch basic patient data
        patient_data = self.fetch_patient_details([patient_id], org_id)[0]
        doc_patients_ref = self.__db.collection("patients").document(uid)
        data = doc_patients_ref.get().to_dict()
        patient_data.update(data[str(patient_id)])

        ## Fetch Hospital notes
        notes = doc_patients_ref.collections()
        notes_ref: CollectionReference = None
        for coll in notes:
            notes_ref = coll
        notes_doc = notes_ref.document(str(patient_id))
        patient_data["notes"] = notes_doc.get().to_dict()

        if(stats):
            patient_data["health_data"] = self.fetch_health_data(patient_id, dev_mode=True)

        return patient_data
    
    def fetch_health_data(self, patient_id: int, dev_mode: bool = True) -> dict[str, object]:
        health_data = {}

        if(dev_mode):
            with open("ai_chaperone/utils/fake_health_data.json", "r") as file:
                data: dict = json.load(file)
            for key in data.keys():
                for entry in data[key]:
                    time_keys = ["timestamp"]
                    if("timestamp" not in entry):
                        time_keys = ["start_time", "end_time"]
                    for key in time_keys:
                        entry[key] = datetime.strptime(entry[key], "%Y-%m-%dT%H:%M:%S%z")
            return data

        ## Fetch Patient Health Data from Firebase
        health_data_ref = self.__db.collection("health_data")
        query_result = health_data_ref.where(filter=FieldFilter("user_id", "==", patient_id)).get()
        health_doc_ref: DocumentReference = None
        for doc in query_result:
            health_doc_ref = doc
        
        health_doc_ref = health_data_ref.document(health_doc_ref.id)
        for coll in health_doc_ref.collections():
            coll_ref: CollectionReference = coll
            name = coll_ref.id
            health_data[name] = [data.to_dict() for data in coll_ref.stream()]
        
        return health_data
    
    def setup_health_data(self, patient_id: int, org_id: int):
        uid = self.fetch_user_data_by_user_id(patient_id, org_id, send_ref_id=True)
        doc_ref = self.fetch_data(uid, "health_data", send_ref=True)
        snapshot = doc_ref.get()
        if snapshot.exists:
            return True
        
        user_data = self.fetch_user_data_by_user_id(patient_id, org_id)
        allowed_users = [user_data["doctor_id"], user_data["guardian_id"]]
        setup_data = {
            "allowed_org": org_id,
            "allowed_users": allowed_users,
            "user_id": patient_id
        }

        doc_ref.set(setup_data, merge=True)
        return True
