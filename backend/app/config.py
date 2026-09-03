from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    database_url: str = "sqlite:///./dev.db"
    firebase_credentials_path: str = "./firebase-service-account.json"
    cors_origins: str = "http://localhost:5173"
    pdf_storage_dir: str = "./pdf_storage"
    max_pdf_size_mb: int = 100

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    @property
    def cors_origins_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


settings = Settings()
