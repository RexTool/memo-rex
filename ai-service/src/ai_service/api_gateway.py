import datetime
from fastapi import FastAPI  # pyright: ignore[reportMissingImports]
import pydantic

app = FastAPI()

class validate_request(pydantic.BaseModel):
    pr_id : int
    pr_name : str
    pr_author : str
    pr_approval_date : datetime.datetime
    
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