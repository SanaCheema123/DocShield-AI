from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    DATABASE_URL: str
    APP_NAME: str
    APP_VERSION: str
    SECRET_KEY: str
    UPLOAD_FOLDER: str

    class Config:
        env_file = ".env"


settings = Settings()