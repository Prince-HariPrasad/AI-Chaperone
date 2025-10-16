from agent_module import construct_chain, setup_rag_agent

import os

class ConvChainManager:
    def __init__(self):
        self.cache = {}
        print("Initializing RAG Agent...")
        self.rag_agent = setup_rag_agent()
        print("RAG Agent initialized Successfully!!")

    def fetch_conv_chain(self, id):
        if id not in self.cache:
            self.cache[id] = construct_chain(id)
            print("Chain constructed!!!")
        return self.cache[id]
    
    def clear_cache(self, id):
        if id in self.cache:
            del self.cache[id]
        file_path = "history/"+id+".json"
        print(file_path, end=" ")
        if os.path.exists(file_path):
            print("exists. Deleting...")
            os.remove(file_path)
    
    def fetch_rag_agent(self):
        return self.rag_agent