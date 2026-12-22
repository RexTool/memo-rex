.PHONY: setup run

setup:
	uv sync

run:
	uv run uvicorn api_gateway:app --reload

update:
	uv run --env-file ../../src/.env python inference.py
	