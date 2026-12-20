.PHONY : setup run

setup:
	uv sync
	uv add fastapi uvicorn

run: 
	uv run uvicorn ai_service.api_gateway:app --reload
