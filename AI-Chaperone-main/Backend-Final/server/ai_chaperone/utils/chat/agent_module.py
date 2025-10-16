from langchain_core.prompts.chat import ChatPromptTemplate
from langchain.chains import ConversationChain
from langchain.memory import ConversationBufferMemory
from langchain_community.document_loaders import Docx2txtLoader
from langchain.text_splitter import TokenTextSplitter
from langchain.chains.combine_documents import create_stuff_documents_chain
from langchain.chains.retrieval import create_retrieval_chain
from langchain_chroma import Chroma

from .llm_module import LLMResource
from .message_history import FileChatMessageHistory
from ...utils import extract_details_from_id

def construct_sys_prompt(uid: str):
    if LLMResource.sys_chat_prompt is None:
        with open("ai_chaperone/utils/chat/prompt_template.txt") as file:
            sys_prompt = file.read()
            LLMResource.sys_chat_prompt = ChatPromptTemplate.from_template(sys_prompt)
    data = LLMResource.db_interface.fetch_profile_data(uid)
    final_prompt = LLMResource.sys_chat_prompt.format_messages(
        name=data["name"],
        age=data["age"],
        gender=data["gender"],
        guardian=data["guardian_name"],
        doctor=data["doctor_name"]
    )
    return final_prompt[0].content

def setup_rag_agent():
    resource = LLMResource.RAG_Resources
    print("Initializing Vector DB...")
    ## Vector DB Initialization
    vectordb = Chroma(
        collection_name="alz_docs",
        embedding_function=resource.embedding,
        persist_directory=resource.persist_directory,
    )

    print("Documents available:", vectordb._collection.count())
    ## If Vector DB is empty, reinitialize it.
    if vectordb._collection.count() == 0:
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
        output_parser=resource.output_parser,
    )

    qa_chain = create_retrieval_chain(
        vectordb.as_retriever(),
        combine_docs_chain
    )

    return qa_chain

def construct_chain(id: str):
        org_id, user_id = extract_details_from_id(id)
        uid = LLMResource.db_interface.fetch_user_data_by_user_id(user_id, org_id, send_ref_id=True)
        filemem = FileChatMessageHistory("virtual_assistant", uid)
        if(filemem.messages == []):
            filemem.add_user_message(
                construct_sys_prompt(uid)
            )
            filemem.add_ai_message("")
        memory = ConversationBufferMemory(
            chat_memory=filemem
        )
        chat_llm, output_parser = LLMResource.manager.load_default("virtual_assistant")
        convchain = ConversationChain(
            llm = chat_llm,
            memory = memory,
            output_parser = output_parser,
        )
        print("Chain constructed successfully!!")
        return convchain