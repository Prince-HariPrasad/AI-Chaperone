from .agent_module import setup_rag_agent, construct_chain
from .message_history import FileChatMessageHistory
from .audio_module import AudioProcessor
from ...utils import extract_details_from_id

from django.core.files.uploadedfile import UploadedFile

import os
import traceback

class AgentManager:
    def __init__(self):
        self.cache = {}
        print("Initializing RAG Agent...")
        self.rag_agent = setup_rag_agent()
        print("RAG Agent initialized Successfully!!")
        self.audio_processor = AudioProcessor()

    def fetch_conv_chain(self, id: str):
        if id == "abcd":
            id = "45389_10001"
        if id not in self.cache:
            print("Creating Chain...")
            self.cache[id] = construct_chain(id)
        return self.cache[id]
    
    async def chat_with_assistant(self, id: str, question: str):
        assistant = self.fetch_conv_chain(id)
        try:
            print("Chatting with user..")
            response = assistant.predict(input=question)
            return {
                'processed':True, 
                'response':response
            }
        except Exception as e:
            traceback.print_exc()
            return {
                "processed": False,
                "message": "Something went wrong!! Please try later."
            }
        
    async def talk_with_assistant(self, id: str, audio_file: UploadedFile, text_only: bool) -> str | dict:
        try:
            org_id, user_id = extract_details_from_id(id)
            query, emotion = self.audio_processor.process_audio(audio_file, id)
            print("Processed Audio File!! Chatting...")
            result = await self.chat_with_assistant(id, query)
            print("Chatting complete for id: ", id)
            data = result["response"]
            response = {
                "processed": True, 
                "text": data, 
                "org_id": org_id, 
                "user_id": user_id
            }

            if(text_only):
                print("Returning Text Only...")
                return response
            print("Converting to Audio...")
            response_audio_file_path = self.audio_processor.convert_to_audio(data, id)
            return response_audio_file_path
        except Exception as e:
            traceback.print_exc()
            return {
                "processed": False,
                "message": "Something went wrong!! Please try later."
            }
        
    async def chat_with_agent(self, question: str):
        try:
            print("Asking RAG Agent:")
            query = {"input": question}
            chat_response = self.rag_agent.invoke(query)
            response = {
                'processed': True,
                "question": question,
                'response': chat_response["answer"]
            }
            return response
        except Exception as e:
            traceback.print_exc()
            return {
                "processed": False,
                "message": "Something went wrong!! Please try later."
            }
    
    def fetch_history(self, chat_id: str) -> list[dict[str: object]]:
        chain = self.fetch_conv_chain(chat_id)
        mem_ref: FileChatMessageHistory = chain.memory.chat_memory
        history: list = mem_ref.messages_to_dict(mem_ref.messages)
        return history[2:]
    
    def clear_history(self, chat_id: str) -> bool:
        try:
            chain = self.fetch_conv_chain(chat_id)
            mem_ref: FileChatMessageHistory = chain.memory.chat_memory
            mem_ref.clear()
            return True
        except Exception as e:
            traceback.print_exc()
            return False

    def clear_cache(self, chat_id: str):
        if chat_id in self.cache:
            del self.cache[chat_id]
        file_path = "history/"+chat_id+".json"
        print(file_path, end=" ")
        if os.path.exists(file_path):
            print("exists. Deleting...")
            os.remove(file_path)