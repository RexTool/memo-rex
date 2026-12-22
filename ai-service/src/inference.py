# This file contains the code for accessing the private inference database
import httpx
import os

acc_id = os.getenv("ACC_ID") # Account id
infrence_db_id = os.getenv("DB_ID") # ai-module databse id
api_key = os.getenv("AI_MODULE_API") # API key for accessing the database

url = f"https://api.cloudflare.com/client/v4/accounts/{acc_id}/d1/database/{infrence_db_id}/query"

headers = {
    "Authorization": f"Bearer {api_key}", # Sending the info that we have the access to the db
    "Content-Type": "application/json" # Sending the info that we are sending json data
}

# sql querry
payload = {
    "sql" : """create table if not exists sample_table (
        id integer primary key,
        name text
        );"""
}

response = httpx.post(url, headers=headers, json=payload) # Sending the request to the database
print(response.json()) # Printing the response from the database