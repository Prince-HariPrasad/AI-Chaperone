# Langchain Server [Experimental]

This is an experimental server built with Flask. Any new AI-related features to the backend will be tried and tested in this server. This server is built with **Flask** framework, and uses **Langchain** Library for Chat Implementation. Only after proper implementation, will the feature be shifted to Final Backend Server.

To setup the server, follow the same steps as Backend-Final Server. *Note: Firebase will not be implemented in this server, as we will not handle live data for experimental purposes.*

 - To start the server, run the following commands from the root folder: 
    - `langchain-backend\Scripts\activate`
    - `python app.py`

 ## Server Setup

1) Create a virtual environment called **langchain-backend** in this folder: 
    
    `python -m venv langchain-backend`

    Activate environment before next step with: `langchain-backend\Scripts\activate`

2) Install all dependencies for Python Server: 

    `python -m pip install -r requirements.txt`

3) Paste the *.env* file in this folder[Obtain it from me]

## Research Notebooks
To first test out a feature, create a Python Notebook in *Research Notebooks* folder and test it out there. After developing that feature in a usable format, shift it to the server under your module.