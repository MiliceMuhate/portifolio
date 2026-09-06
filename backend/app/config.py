from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    database_url: str = "sqlite:///./dev.db"
    firebase_credentials_path: str = "./firebase-service-account.json"
    cors_origins: str = "http://localhost:5173"
    pdf_storage_dir: str = "./pdf_storage"
    max_pdf_size_mb: int = 100
    # Tutor de IA: NÃO é o SDK bedrock-runtime da AWS — é a API nativa da
    # Anthropic (POST /v1/messages), servida através de um proxy que a
    # AWS opera para clientes empresariais (base_url num domínio *.api.aws),
    # autenticada com x-api-key + um workspace_id da própria Anthropic.
    anthropic_api_key: str = ""
    anthropic_base_url: str = "https://aws-external-anthropic.us-east-2.api.aws"
    anthropic_workspace_id: str = ""
    anthropic_model: str = "claude-haiku-4-5"

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    @property
    def cors_origins_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


settings = Settings()
