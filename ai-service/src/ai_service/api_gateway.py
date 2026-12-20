from fastapi import FastAPI  # pyright: ignore[reportMissingImports]

app = FastAPI()

@app.get("/")
def display_hello():
    return {"message": "Hello world from api_gateway"}
