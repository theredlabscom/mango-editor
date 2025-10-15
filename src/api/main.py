from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import RedirectResponse
import os

app = FastAPI()
app.mount("/editor", StaticFiles(directory="/app/frontend"), name="editor")

SOURCE_DIR = os.getenv("SOURCE_DIRECTORY", "/src")


@app.get("/")
def list_files():
    return RedirectResponse("/editor/index.html")


@app.get("/list")
def list_files():
    files = os.listdir(SOURCE_DIR)
    return files


@app.get("/create/{file}")
def create_file(file: str):
    filepath = f"{SOURCE_DIR}/{file}"
    if not os.path.exists(filepath):
        with open(filepath, "w") as fp:
            fp.close()
        return {"success": True}
    return {"success": False}

@app.get("/read/{file}")
def read_file(file: str):
    filepath = f"{SOURCE_DIR}/{file}"
    if os.path.exists(filepath):
        contents = ""
        with open(filepath) as fp:
            contents = fp.read()
            fp.close()
        return {
            "success": True,
            "content": contents
        }
    return {"success": False}


@app.get("/update/{file}")
def update_file(file: str):
    return {"success": True}


@app.get("/delete/{file}")
def delete_file(file: str):
    filepath = f"{SOURCE_DIR}/{file}"
    if os.path.exists(filepath):
        os.unlink(filepath)
        return { "success": True }
    return {"success": False}
