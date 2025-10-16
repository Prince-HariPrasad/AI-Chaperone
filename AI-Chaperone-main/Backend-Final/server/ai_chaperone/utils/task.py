from .firebase.firestore import FirestoreUtil
import json

class PerformTask:
    def __init__(self):
        self.db_interface = FirestoreUtil()
    
    def performTask(self, *args):
        '''
        Function to trigger a specific task.
        '''
        filePath = args[0]
        user_id = int(args[1])
        org_id = int(args[2])
        uid = self.db_interface.fetch_user_data_by_user_id(user_id, org_id, send_ref_id=True)
        print(filePath, user_id, uid, org_id)
        db = self.db_interface
        insertData(filePath, db, uid)

def insertData(file, db: FirestoreUtil, uid):
    with open(file, "r+") as file:
        data = json.load(file)
    doc_paths = {
        'emotion' : f"health_data/{uid}/mental_health",
        'emotions' : f"health_data/{uid}/mental_health",
        'heart_rate': f"health_data/{uid}/heart_rate",
        'steps': f"health_data/{uid}/steps",
        'sleep': f"health_data/{uid}/sleep",
        'exercise': f"health_data/{uid}/exercise",
    }

    for key in data:
        arr = data[key]
        collPath = doc_paths[key]
        print(collPath)
        print("Adding Data", end="")
        for i in range(0, len(arr), 100):
            vals = arr[i: min(i+100, len(arr))]
            db.batch_insert_data(collPath, None, vals)
            print('.', end='')
    
    print("Data Added successfully!!")
    
