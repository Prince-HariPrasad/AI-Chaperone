import os
from initialize import init_doc_store, define_components, define_pipeline

with open('secret.txt', 'r') as file:
    API_Key = file.read()

def init_pipeline():
    path = 'RAG Files/'
    files = os.listdir(path)
    document_Store = init_doc_store(path, files)
    retreiver, prompt_builder, generator = define_components(document_Store, API_Key)
    pipeline = define_pipeline(retreiver, prompt_builder, generator)
    return pipeline

def generate_response(question, pipeline):
    response = pipeline.run({
        'retriever':{'query':question},
        'prompt_builder':{'question':question}
    })
    response = response['llm']['replies'][0]
    return response