#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

docker compose up --build --detach
docker compose ps
printf '\nPortfolio disponivel em http://localhost:8080\n'
