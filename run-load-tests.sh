#!/bin/bash
set -e

# Verifica se o título foi fornecido
if [ -z "$1" ]; then
  echo "❌ Error: You must provide a title for the load test."
  echo "Usage: $0 <test-title>"
  exit 1
fi

TEST_TITLE="$1"
REPORT_DIR="load-tests/reports/$TEST_TITLE"

# Cria a pasta de relatórios
mkdir -p "$REPORT_DIR"

# 1️⃣ Rodar seed para popular banco
echo "Running seed..."
pnpm ts-node scripts/seed-full.ts

# 2️⃣ Exportar IDs do JSON como variáveis de ambiente
echo "Exporting seed IDs..."
BOARDS=$(jq -c '.boards' load-tests/seed-ids.json)
LISTS=$(jq -c '.lists' load-tests/seed-ids.json)
CARDS=$(jq -c '.cards' load-tests/seed-ids.json)
echo "BOARDS: $BOARDS"
echo "LISTS: $LISTS"
echo "CARDS: $CARDS"

# 3️⃣ Rodar scripts k6 com dashboard web e export HTML
echo "Running k6 load tests..."

for script in boards lists cards; do
  JSON_REPORT="$REPORT_DIR/${script}-report.json"
  HTML_REPORT="$REPORT_DIR/${script}-dashboard.html"

  echo "Running $script.js -> JSON: $JSON_REPORT, HTML: $HTML_REPORT"

  # Rodar k6 com dashboard web e exportar para HTML
  K6_WEB_DASHBOARD=true \
  K6_WEB_DASHBOARD_EXPORT="$HTML_REPORT" \
  k6 run \
    --env BOARDS="$BOARDS" \
    --env LISTS="$LISTS" \
    --env CARDS="$CARDS" \
    "load-tests/${script}.js" --out "json=${JSON_REPORT}"

  echo "Reports generated: JSON -> $JSON_REPORT, HTML -> $HTML_REPORT"
done

echo "✅ All load tests finished! Reports are in $REPORT_DIR"
