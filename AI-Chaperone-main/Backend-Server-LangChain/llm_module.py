from langchain_huggingface import HuggingFaceEndpoint, ChatHuggingFace
from langchain_core.prompts.chat import ChatPromptTemplate
from langchain_ollama import ChatOllama
from langchain_community.embeddings import HuggingFaceInferenceAPIEmbeddings

import os

class LLMManager:
    def load_default_llm(self, key: str):
        if key not in self.Constants.default_llms:
            raise Exception("No such key available!! Please check once again!!")
        model_id = self.Constants.default_llms[key]
        return self.load_llm_from_ollama(model_id)

    def load_llm_from_ollama(self, model_id: str):
        return ChatOllama(
            model=model_id,
        )
    
    def load_llm_from_huggingface(self, model_id: str):
        llm = HuggingFaceEndpoint(
            repo_id=model_id,
            task="text-generation",
        )
        chat = ChatHuggingFace(llm=llm, verbose=False)
        return chat
    
    class Constants:
        llm_models = ["mistralai/Mistral-7B-Instruct-v0.2", "deepseek-ai/DeepSeek-R1-Distill-Qwen-1.5B", "microsoft/phi-2"]
        gradio_interfaces = {
            "mistral": "Logeswaransr/Mistral-Interface",
            "phi": "Logeswaransr/Microsoft-Phi-Interface"
        }
        ollama_models = ["deepseek-r1:1.5b", "falcon3:3b", "smollm", "gemma:2b", "phi", "stablelm-zephyr"]

        default_llms = {
            "virtual_assistant":ollama_models[3],
            "enquiry_chatbot":ollama_models[0]
        }


class LLMResource:
    sys_chat_prompt: ChatPromptTemplate = None
    manager = LLMManager()

    class RAG_Resources:
        chunk_size = 100 # No of tokens allowed in a chunk
        chunk_overlap = 10 # Max no of tokens that can be overlapped in a chunk

        ## Declaring Static Resources
        persist_directory = "docs/chroma/"

        template_str = ""
        with open("Research Notebooks/rag_prompt_template.txt") as file:
            template_str = file.read()

        rag_prompt_template = ChatPromptTemplate.from_template(template_str)

        ## Model Initialization
        embedding = HuggingFaceInferenceAPIEmbeddings(
            model_name="sentence-transformers/all-mpnet-base-v2",
            api_key=os.getenv("HF_TOKEN")
        )

        llm = LLMManager().load_default_llm("enquiry_chatbot")