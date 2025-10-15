FROM python:3.13-slim

RUN mkdir /app
RUN mkdir /src

WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt

EXPOSE 8000

ENTRYPOINT ["fastapi", "run", "./app/main.py", "--host=0.0.0.0", "--reload"]