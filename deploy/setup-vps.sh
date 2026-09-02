#!/usr/bin/env bash
# Corre este script UMA VEZ no VPS (via ssh, como o utilizador que vai
# correr o Docker) para preparar o deploy por "git push".
#
# Uso:
#   scp deploy/setup-vps.sh o-teu-user@o-teu-vps:~
#   ssh o-teu-user@o-teu-vps
#   bash setup-vps.sh
#
# Parâmetros opcionais (env vars):
#   REPO_BARE=$HOME/mytracker.git   # onde fica o repositório git "nu"
#   WORK_TREE=/opt/mytracker        # onde ficam os ficheiros da app + docker-compose
set -euo pipefail

REPO_BARE="${REPO_BARE:-$HOME/mytracker.git}"
WORK_TREE="${WORK_TREE:-/opt/mytracker}"

if [ ! -d "$WORK_TREE" ]; then
  sudo mkdir -p "$WORK_TREE"
  sudo chown "$USER":"$USER" "$WORK_TREE"
fi
# backend/ criado já agora para poderes colocar o .env e a service account
# do Firebase ANTES do primeiro push (checkout -f não apaga ficheiros não
# rastreados, por isso isto sobrevive a todos os deploys seguintes).
mkdir -p "$WORK_TREE/backend"

git init --bare "$REPO_BARE"

cat > "$REPO_BARE/hooks/post-receive" <<HOOK
#!/usr/bin/env bash
set -euo pipefail
git --work-tree=$WORK_TREE --git-dir=$REPO_BARE checkout -f main
cd $WORK_TREE
docker compose up -d --build
HOOK

chmod +x "$REPO_BARE/hooks/post-receive"

echo ""
echo "Configurado. ANTES do primeiro push, cria aqui no VPS:"
echo "  - $WORK_TREE/.env                                  (POSTGRES_PASSWORD, CORS_ORIGINS, VITE_API_URL)"
echo "  - $WORK_TREE/backend/firebase-service-account.json (chave da service account do Firebase Admin)"
echo ""
echo "Estes dois ficheiros não vêm do git (estão no .gitignore) e sobrevivem a cada"
echo "deploy seguinte, porque o hook faz 'checkout -f' e nunca 'git clean'."
echo ""
echo "Depois, na tua máquina local, dentro do repositório do projeto, corre:"
echo ""
echo "  git remote add producao ssh://$USER@$(hostname -I 2>/dev/null | awk '{print $1}')$REPO_BARE"
echo "  git push producao main"
