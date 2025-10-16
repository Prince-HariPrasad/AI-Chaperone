# Research Notebooks

This folder deals with all of the undergoing researches related to our application. We mainly experiment with Python Language.

To first test out a feature, create a Python Notebook in *Research Notebooks* folder and test it out there. After developing that feature in a usable format, shift it to the server under your module.

# Features Researched

## Conversation Agent
A Conversation Agent is implemented using 3 related components:
 - **Speech-to-Text**
 - **Large Language Model**
 - **Text-to-Speech**

We will deal with each component separately, and combine it with a pipeline.

### Speech-to-Text

Currently, We are utilizing **OpenAI**'s *Whisper Model*, publicly hosted in Huggingface. It is currently utilized through *Inference Endpoints* feature, but, we have little control over it. A Local model could be hosted, for more targeted and translatable output.

### Large Language Model

It is the main component of our Chatbot, and powers the conversation feature. Currently, we have following features of models what we can utilize for our project:
 - **Mistral AI** - All Models
 - **Meta** - LLaMa models [*llama-2-\**] 12 models
 - **Google** - Gemma Models [Requested for access].

For Improved Functionalities, we utilize **LangChain** library as a wrapper. In this scenario, it acts as a Conversation Manager, maintaining contexts through each conversation.

### Text-to-Speech

For Text-to-Speech models, we use 2 tools:
 - **Pyttsx3:** - TTS Engine capable of generating basic, monotonic voices. It can translate text to audio locally.
    - Free
    - Locally run
    - Poor Audio Translation
    - Basic TTS
 - **ElevenLabs.io** - AI Audio Platform, capable of Multilingual, Multi-vocal, Expressionable Text-to-Speech Functionality.
    - Paid [ 10,000 tokens(characters) free per month ]
    - Run in Cloud [ AI Support ]
    - Good Audio Translation
    - Supports Custom Voices.

## Disease Enquiry Chatbot

This feature aims to provide a 24x7 Chatbot, capable of answering User Queries related to Alzheimer's Disease. The answers are backed up by Psychiatrists-approved Data, providing credibility. 

This functionality is achieved through *Retrieval-Augmented Generation***(RAG)** framework. RAG is a wrapper around LLMs, that provide contextual information related to queries for chatbots. It utilizes Vector Stores, and advanced Retrieval Techniques to achieve this. 

We use **LangChain** to build this Enquiry Chatbot, with resources provided by Psychologists. This model is, again, powered by above-listed LLMs.