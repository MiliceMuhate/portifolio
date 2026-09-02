#!/usr/bin/env bash
# Deploy manual alternativo (sem git push): sincroniza o código-fonte para
# o VPS via rsync/ssh e reconstrói os containers lá. Útil para um VPS que
# ainda não tenha o repositório "bare" configurado (ver deploy/setup-vps.sh
# para o fluxo por "git push", que é o método recomendado).
#
# Uso: VPS_HOST=user@1.2.3.4 VPS_PATH=/opt/mytracker npm run deploy
set -euo pipefail

: "${VPS_HOST:?Defina VPS_HOST (ex: user@1.2.3.4)}"
: "${VPS_PATH:=/opt/mytracker}"

rsync -avz --delete \
  --exclude 'node_modules' \
  --exclude 'dist' \
  --exclude '.git' \
  --exclude '.env' \
  --exclude 'backend/.venv' \
  --exclude 'backend/__pycache__' \
  --exclude 'backend/*.db' \
  --exclude 'backend/firebase-service-account.json' \
  --exclude 'backend/.env' \
  ./ "$VPS_HOST:$VPS_PATH/"

ssh "$VPS_HOST" "cd $VPS_PATH && docker compose up -d --build"
