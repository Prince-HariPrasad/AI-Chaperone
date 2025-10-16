# AI-Chaperone

**AI Chaperone** is an application designed to aide Alzheimer's Patients in their daily lives. The current application focuses on providing users with an AI-enabled Voice Assistant, that can be interacted either through voice or through text. An overview of aur app features are: 
 - **Virtual Assistant**
 - **Awareness Chatbot for Alzheimer's Disease**
 - **Location Tracking**
 - **Task Scheduling**
 - **Mental Health Monitoring - Using Emotion Recognition**
 - **Emergency SOS**

# Primary Goals

- Our app aims to be a companion for Alzheimer's patients in early and middle stages. We aim to provide them a virtual assistant that helps them carry on their daily lives by assisting them. Since they are not in their severe stage, they will need very little supervision. We aim to provide that virtually.
  
- For severe stages, our app acts as a virtual companion which converses with them regularly.

- Each patient will be connected to their caregiver. They can be their guardian or a caretaker medically assigned to them. They can virtually chat with them or directly call them when the patient is in need of them.

- Doctors, mainly Psychiatrists and Geriatricians, can manage their patients through our app. We provide them an interface to manage and track their patients. We also allow them to obtain Patient data (which will be purely confidential) to track Alzheimer's Symptoms.

# Unique Features of App

The project's main features include:

- **Virtual Assistant:** [Main Feature of our App] We provide a LLM-powered Virtual Assistant that can interact with the patients with some personality. By integrating NLP capabilities, We aim to provide a Voice assistant that can be activated with a tap!

- **Mental Health Monitoring:** For constant tracking of mental health, we have developed an AI model that can classify emotions of patients by analyzing their voice. Also, upon successful integration with their smart watches, we can collect and track patient's health data (such as heartbeat, steps taken, temperature, etc.).

- **User Personalization:** Our Virtual Assistant is personalized for each user, based on their current emotion and mental state. We humanize the bot responses and provide a caring personality to them, which was the feedback expected by users in some evaluations. This acts as an advantage to elderly people, since we provide a companion that they can talk to when they are bored or confused.

- **Reminders:** Since Alzheimer's patients tend to forget some of the small details, we aim to fulfill that for them. Our app allows them to conveniently set up reminders (daily or specific), so that we can remind them if they can't.

- **Memory Games:** As an exercise to improve mental health and to prevent further progress of Alzheimer's Disease, We provide interactive memory recalling games. They can be as simple as shape matching, or as personalized as guessing the family member.

- **Location Tracking:** - For guardians to monitor their patients, we provide a location tracking feature to find them in case the patient gets lost. Of course, this feature is implemented with their consent.[Don't consider the last line, since it is implied].

- **Instant Communication:** When they are feared or confused, Alzheimer's Patients may need to contact their guardian instantly; For this purpose, We are providing a dedicated line to instantly call or message their guardians/caretakers/Doctors.

- **Enquiry Chat bot:** With the motive of solving any queries regarding Alzheimer's Disease, We have implemented an enquiry chat bot proficient in this domain. For data accuracy and preventing misinformation, The bot has been trained with data provided by partnered psychiatrists and field-experts; To ensure that the data is updated, we have utilized RAG ( Retrieval-Augmented Generation ) technology with our bot.

- **Emergency SOS:** Upon any emergency of patients, we have implemented a SOS button that alerts the Patient's guardians and caretakers immediately. Along with the alert, the patient's location is shared for immediate response.

- **Patient Management:** We also provide a management system that allows psychiatrists to manage their patients and track them individually. Upon accessing each patient, we provide a dashboard that summarizes the patient's behavior based on the collected data and past interactions.

- **Automation:** We automate the process of generating reports that help doctors to summarize the patient's current status. For this, we have, and will, work closely with field experts to generate a report.

# Details

We utilized an open-source LLM: [mistralai/Mistral-7B-Instruct-v0.1](https://huggingface.co/mistralai/Mistral-7B-Instruct-v0.1) model as a base for our Virtual Assistant. For *Speech-to-Text* conversion, we are utilizing another open-source AI model: [openai/whisper-large-v3](https://huggingface.co/openai/whisper-large-v3) model, which enables our Assistant to understand multi-language conversations. Both models are hosted and accessed via cloud using *HuggingFace Inference API*.

By integrating **Retrieval-Augmented Generation (RAG)** technology, we achieved an Awareness Chatbot with the same model. For this implementation, We are currently using *HayStack* library, but, we are converting to *LangChain* for a stable release. 

We developed a LSTM Model that is capable of classifying audio data into 7 emotions. This model id trained using [**Toronto emotional speech set (TESS)**](https://www.kaggle.com/datasets/ejlok1/toronto-emotional-speech-set-tess) dataset, availabe open source in Kaggle.


# Target Audience

- Our primary target audience is *Alzheimer's patients* at their early and middle stages. With the demographic of the disease, they are mostly in the age range of 50 - 70 years.

- With the patients, we also provide an interface for their guardians; Each patient is mapped to their *Primary Guardian* or *A Set of Guardians*, based on their wish.

- Finally, a version of the app is built for *Medical Caretakers and Psychiatrists*, to manage, track and assist their list of patients in need.

# Business Model

We aim to provide a subscription-based model, marketed to **Hospitals, Medical Institutions and Psychiatric Clinics**. Upon subscription, they get an annual package and a dedicated infrastructure that provides app access and features to their patients and customers.
