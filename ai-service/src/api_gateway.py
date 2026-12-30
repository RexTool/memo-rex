# Used to get data from the main db
import datetime
import pydantic
from fastapi import FastAPI  # pyright: ignore[reportMissingImports]

app = FastAPI()

class validate_request(pydantic.BaseModel):
    pr_id : int
    pr_name : str
    pr_author : str
    pr_approval_date : datetime.datetime

class validate_code(pydantic.BaseModel):
    file_name : str #file path
    status : str #if the code was added, modified or deleted
    additions : int #number of lines added
    deletions : int #number of lines deleted
    changes : int # total number of lines changed
    patch : str #the patch of the code changes
    content : str # complete source code
    prev_name : str #previous file name if the file was renamed

@app.get("/")
def display_hello():
    return {"message": "Hello world from api_gateway"}

@app.post("/pr")
def request_handler(request : validate_request):
    return {"pr_id" : request.pr_id, 
            "pr_name" : request.pr_name, 
            "pr_author" : request.pr_author, 
            "pr_approval_date" : request.pr_approval_date
            }

@app.post("/code")
def code_handler(request : validate_code):
    return {"file_name" : request.file_name, 
            "status" : request.status, 
            "additions" : request.additions, 
            "deletions" : request.deletions, 
            "changes" : request.changes, 
            "patch" : request.patch, 
            "content" : request.content, 
            "prev_name" : request.prev_name
            }