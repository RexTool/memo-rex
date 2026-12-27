# This file contains the code for accessing the private inference database
import httpx
import os
from rich.console import Console
from tabulate import tabulate


acc_id = os.getenv("ACC_ID") # Account id
infrence_db_id = os.getenv("DB_ID") # ai-module databse id
api_key = os.getenv("AI_MODULE_API") # API key for accessing the database

url = f"https://api.cloudflare.com/client/v4/accounts/{acc_id}/d1/database/{infrence_db_id}/query"

headers = {
    "Authorization": f"Bearer {api_key}", # Sending the info that we have the access to the db
    "Content-Type": "application/json" # Sending the info that we are sending json data
}

# Here starts all the helper functions for the inference database
def execute_query(querry : str, url = url, header = headers):
    payload = {"sql" : querry }
    package = httpx.post(url, headers = header, json = payload)
    return package.json()

def create_table(name : str, schema : list):
    return f"create table if not exists {name} ({','.join(schema)})"

def show_table(name : str):    
    response = execute_query(f"select * from {name}")
    rows = response["result"][0]["results"]
    console = Console()
    formatted_table = tabulate(
        rows,
        headers="keys",
        tablefmt="rounded_grid"
    )
    console.print(formatted_table, style = "cyan")
    
def insert_pr():
    pass

def get_pr():
    pass

def update_pr():
    pass

def delete_pr():
    pass

print(execute_query("""
    INSERT INTO sample_table (id, name)
    VALUES
        (1, 'Alex'),
        (2, 'John'),
        (3, 'Sarah'),
        (4, 'Niles'),
        (5, 'Michael');
"""))

if __name__ == "__main__":
    show_table("sample_table")