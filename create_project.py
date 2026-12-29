from pathlib import Path

ROOT = Path(".")

#Create a folder structure

folders = [
    "app/app",
    "app/core",
    "app/rag",
    "app/services",
    "data",
    "templates",
    "static",
    "uploads",
    "tests"
]

#Create a file names
files = [
    "app/main.py",
    "ingest_sample_kb.py",
    "run.py",
    ".env"
]

#create folders

for folder in folders:
    (ROOT / folder).mkdir(parents=True,exist_ok=True)

#create files
for file in files:
    (ROOT / file).touch(exist_ok=True)


print("Project structure created successfully")