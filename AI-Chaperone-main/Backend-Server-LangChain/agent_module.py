from langchain_community.document_loaders import Docx2txtLoader
from langchain.text_splitter import TokenTextSplitter
from langchain.chains import ConversationChain
from langchain.memory import ConversationBufferMemory
from langchain_core.prompts.chat import ChatPromptTemplate
from langchain.chains.combine_documents import create_stuff_documents_chain
from langchain.chains.retrieval import create_retrieval_chain
from langchain_chroma import Chroma

from llm_module import LLMResource
from parsers import ChatOutputParser, DeepseekOutputParser
from message_history import FileChatMessageHistory

def construct_sys_prompt(data):
    if LLMResource.sys_chat_prompt is None:
        with open("Research Notebooks/prompt_template.txt") as file:
            sys_prompt = file.read()
            LLMResource.sys_chat_prompt = ChatPromptTemplate.from_template(sys_prompt)
    final_prompt = LLMResource.sys_chat_prompt.format_messages(
        name=data["name"],
        age=data["age"],
        gender=data["gender"],
        guardian=data["guardian"],
        doctor=data["doctor"]
    )
    return final_prompt[0].content


def load_user_details(user_id):
    details = {
        "loki_odinson_abc1234":{
            "name":"Loki Odinson",
            "age":45,
            "gender":"Male",
            "guardian":"Sylvie",
            "doctor":"Dr. Kang, Psychiatrist"
        },
        "hari_1234abc":{
            "name":"Hari",
            "age":45,
            "gender":"Male",
            "guardian":"Rohan",
            "doctor":"Dr. Nithish, Psychiatrist"
        },
        "45389_10001": {
            "name":"Roshith P B",
            "age":20,
            "gender":"Male",
            "guardian":"Rohan",
            "doctor":"Dr. Loges"
        }
    }
    return details[user_id] if user_id in details else None


def setup_rag_agent():
    resource = LLMResource.RAG_Resources
    print("Initializing Vector DB...")
    ## Vector DB Initialization
    vectordb = Chroma(
        collection_name="alz_docs",
        embedding_function=resource.embedding,
        persist_directory=resource.persist_directory,
    )

    ## If Vector DB is empty, reinitialize it.
    if vectordb._collection.count == 0:
        ## Document Loading
        loader = Docx2txtLoader("..\..\Alzheimer's Disease - RAG Files\Alzheimer's Disease - Main Docs.docx")
        data = loader.load()
        text_splitter = TokenTextSplitter(
            chunk_size=resource.chunk_size,
            chunk_overlap=resource.chunk_overlap
        )
        split_data = text_splitter.split_documents(data)

        ## Vector DB initialization
        vectordb.add_documents(split_data)

    print("Vector DB Initialized Successfully!!")

    ## Chain Initialization
    combine_docs_chain = create_stuff_documents_chain(
        llm=resource.llm, 
        prompt=resource.rag_prompt_template, 
        output_parser=DeepseekOutputParser()
    )

    qa_chain = create_retrieval_chain(
        vectordb.as_retriever(),
        combine_docs_chain
    )

    return qa_chain

def construct_chain(id: str):
        filemem = FileChatMessageHistory("history", id)
        if(filemem.messages == []):
            filemem.add_user_message(
                construct_sys_prompt(
                    load_user_details(id)
                )
            )
            filemem.add_ai_message("")
        memory = ConversationBufferMemory(
            chat_memory=filemem
        )
        chat_llm = LLMResource.manager.load_default_llm("virtual_assistant")
        convchain = ConversationChain(
            llm = chat_llm,
            memory = memory,
            output_parser = ChatOutputParser()
        )
        return convchain