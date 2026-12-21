.PHONY : setup run

setup:
	uv sync 
	uv add fastapi uvicorn

run: 
	uv run uvicorn ai_service.api_gateway:app --reload
	# ai_service.api_gateway:app is the path to the FastAPI app
	# app is the fastapi instance
	# --reload is used to display realtime changes
