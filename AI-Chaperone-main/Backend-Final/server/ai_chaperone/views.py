from rest_framework.response import Response
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework import status
from django.http import FileResponse

from adrf.decorators import api_view
import traceback

from .utils.chat import manager
from .utils.firebase.firestore import FirestoreUtil
from .utils.exception import MsgException
from .utils.firebase.user_auth import UserRegistration
from .utils.data_analysis.health import process_heart_data
from .utils.data_analysis.mental_health import construct_visual_data
from .utils.task import PerformTask

import traceback

# Create your views here.

class TestView(APIView):
    def getSampleData(self, request: Request):
        print("Type:",type(request))
        token = request.headers.get("Authorization")
        print("Token:", token)
        return Response(
            {"response": "Success!!" }
        )
    
    def get(self, request:Request):
        return self.getSampleData(request)
    
@api_view(["POST"])
async def chat_handler(request: Request, chat_id: str):
    question = request.data.get("question")
    response = await manager.chat_with_assistant(chat_id, question)
    return Response(response)

@api_view(["POST"])
async def agent_handler(request: Request, chat_id: str):
    question = request.data.get("question")
    print("RAG Requesting ID: ", chat_id)
    response = await manager.chat_with_agent(question)
    return Response(response)

@api_view(["POST"])
async def talk_to_assistant(request: Request, chat_id: str):
    audioFile = request.FILES.get("audioFile")
    text_only = request.query_params.get("text_only", True) in ["True", "true", True]
    response = await manager.talk_with_assistant(chat_id, audioFile, text_only)
    if(type(response) == str):
        return FileResponse(open(response, "rb"), filename="audio.mp3")
    return Response(response)


class ChatHistoryView(APIView):
    def get(self, request: Request, chat_id: str):
        history = manager.fetch_history(chat_id)
        last_response = request.query_params.get("last_response", False) in ["True", "true", True]
        if(last_response):
            print("Sending last response...")
            return Response({"message": history[-1]})
        print("Sending full history...")
        return Response({"history": history})
    
    def delete(self, request: Request, chat_id: str):
        status = manager.clear_history(chat_id)
        message = "Chat History cleared succesfully!!" if status else "Something went wrong. Please Try Again!!"
        return Response({
            "processed": status,
            "message": message
        })

class RoleValidationView(APIView):
    def __init__(self):
        super().__init__()
        self.login_interface = FirestoreUtil()
    
    def post(self, request: Request):
        email = request.data.get("email")
        role = request.data.get("role")
        try: 
            self.login_interface.validate_user_role(email, role)
        except MsgException as e:
            traceback.print_exc()
            return Response({
                'title':e.title,
                'message': e.message
            }, e.httpStatus)
        return Response({
            'data':'Under Construction',
            'status': "Success!!"
        })

class PatientDataView(APIView):
    def __init__(self):
        super().__init__()
        self.db_interface = FirestoreUtil()

    def get(self, request: Request, patient_id: int):
        stats = request.query_params.get("stats", False)
        print("Stats:", stats)
        try:
            print("Patient ID:", patient_id)
            uid = request.user["uid"]
            org_id = self.db_interface.fetch_org_id_from_user_id(uid)
            data = self.db_interface.fetch_medical_details(uid, patient_id, org_id, stats)
            print("Medical Details fetched!!")
            if(stats):
                print(" Processing Health Data...")
                health_data = data["health_data"]
                health_data["mental_health"] = construct_visual_data(health_data["mental_health"])
                # health_data["heart_rate"] = process_heart_data(health_data["heart_rate"])
                data["health_data"] = health_data
            else:
                data["health_data"] = {}
            return Response(data)
        except Exception as e:
            print(traceback.format_exc())
            return Response({
                "message":"Something went wrong!!"
            }, status.HTTP_500_INTERNAL_SERVER_ERROR)

class ProfileDataView(APIView):
    def __init__(self):
        super().__init__()
        self.db_interface = FirestoreUtil()
    
    def get(self, request: Request):
        uid = request.user["uid"]
        print("Fetching profile Data...")
        data = self.db_interface.fetch_profile_data(uid)
        return Response(data)
    
class PatientCardDataView(APIView):
    def __init__(self):
        super().__init__()
        self.db_interface = FirestoreUtil()

    def get(self, request: Request):
        uid = request.user["uid"]
        user_data = self.db_interface.fetch_user_data(uid)
        patient_ids = user_data["patients"]
        if(patient_ids == []):
            return Response([])
        org_id = user_data["organization"]
        data = self.db_interface.fetch_patient_details(patient_ids, org_id)
        return Response(data)

class TaskView(APIView):
    def post(self, request: Request):
        user_id = request.data["user_id"]
        org_id = request.data["org_id"]
        filePath = request.data["files"]
        
        PerformTask().performTask(filePath, user_id, org_id)
        return Response({'message':'Task completed successfully!!'})

class RegisterView(APIView):
    def __init__(self):
        super().__init__()
        self.register_api = UserRegistration()
    
    def post(self, request: Request):
        data = dict(request.data)

        try: 
            print(data)
            self.register_api.register_user(data)
        except MsgException as e:
            return Response({
                'title':e.title,
                'message': e.message
            }, e.httpStatus)
        
        return Response({
            'status': "Success!!",
            'proceedWithLogin': True
        })