# Backend Server

This is the Backend server that handles all App Logic. The Server is built with Django connected to Firebase. We will deploy all of the stable features we have implemented in this server.

## Server Details

We have developed a Django server that will act as the main Backend server contacted by Websites and Applications. We have integrated it with Firebase for Data Storage and User Auth Services. Our app code come under *server/ai-chaperone* folder.

 - To start the server, run the following commands: 
    
    `cd server`

    `python manage.py runserver 0.0.0.0:8000`
 - Any updates to the code will automatically trigger a restart to the server.

## Server Setup

1) Create a virtual environment called **backend** in this folder: 
    
    `python -m venv backend`

    Activate environment before next step with: `backend\Scripts\activate`

2) Install all dependencies for Python Server: 

    `python -m pip install -r requirements.txt`

3) Paste the *.env* file and *Firebase Admin SDK* file [Obtain it from me]
