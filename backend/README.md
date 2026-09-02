# MyTracker API

Backend FastAPI + PostgreSQL do MyTracker. Substitui o Firestore como base
de dados; o Firebase continua a tratar só da autenticação (email/password +
Google) — este backend verifica o ID token do Firebase em cada pedido, mas
não guarda passwords nem utilizadores próprios.

## 1. Criar a service account do Firebase Admin

1. Firebase Console → Definições do projeto → Contas de serviço.
2. "Gerar nova chave privada" → descarrega um `.json`.
3. Guarda esse ficheiro como `backend/firebase-service-account.json`
   (já está no `.gitignore` — nunca commitar).

## 2. Configuração

```bash
cd backend
cp .env.example .env
```

Edita `.env`:
- `DATABASE_URL` — string de ligação Postgres (ou deixa o valor por
  omissão `sqlite:///./dev.db` para testar localmente sem Postgres).
- `FIREBASE_CREDENTIALS_PATH` — caminho para o ficheiro do passo 1.
- `CORS_ORIGINS` — origens permitidas, separadas por vírgula (ex.:
  `http://localhost:5173,https://oteudominio.com`).

## 3. Correr localmente

```bash
python -m venv .venv
.venv\Scripts\activate      # Windows
pip install -r requirements.txt
alembic upgrade head
uvicorn app.main:app --reload
```

Confirma em `http://localhost:8000/docs` (Swagger UI) e
`http://localhost:8000/health`.

## 4. Migrar dados existentes do Firestore (uma vez)

Se já existirem livros/projetos/estudos/frases/tarefas no Firestore em
produção, corre isto **antes** de apontar o frontend para o novo backend:

```bash
python scripts/migrate_from_firestore.py
```

É seguro correr mais do que uma vez (faz upsert por ID).

## 5. Deploy no VPS (Docker Compose, sem GitHub)

O frontend (`Dockerfile` na raiz) e o backend (`backend/Dockerfile`) são
construídos diretamente no VPS pelo `docker-compose.yml` — não é preciso
Node nem Python instalados lá fora dos containers, nem nenhum serviço de
CI externo.

**Setup único** (ver `deploy/setup-vps.sh`): cria um repositório git "nu"
no VPS com um hook `post-receive` que faz `git checkout -f` + `docker
compose up -d --build` a cada push.

```bash
scp deploy/setup-vps.sh o-teu-user@o-teu-vps:~
ssh o-teu-user@o-teu-vps
bash setup-vps.sh
```

Antes do primeiro push, cria no VPS (dentro de `/opt/mytracker`, ou o
`WORK_TREE` que tenhas escolhido):
- `.env` — com `POSTGRES_PASSWORD`, `CORS_ORIGINS`, `VITE_API_URL=` (vazio,
  ver `.env.example` na raiz do repo).
- `backend/firebase-service-account.json` — a mesma chave do passo 1.

Depois, a partir da tua máquina:

```bash
git remote add producao ssh://o-teu-user@o-teu-vps/home/o-teu-user/mytracker.git
git push producao main
```

Cada `git push producao main` seguinte faz o deploy automaticamente.

**Alternativa sem git remote**: `npm run deploy` (raiz do repo) sincroniza
o código-fonte por `rsync`/SSH e corre `docker compose up -d --build`
remotamente — ver `scripts/deploy-vps.sh`. Útil para um VPS que ainda não
tenha o repositório "nu" configurado.

O domínio/DNS e o certificado TLS do VPS ficam por conta de configuração
manual (ex. Certbot na frente do Nginx) — não estão incluídos aqui.
