#!/bin/sh
set -e

# echo "Running database migrations..."
# if ! npx kysely migrate latest; then
#   echo "❌ Migration failed"
#   exit 1
# fi

# echo "✅ Migrations complete"


# echo "Running database seeds..."
# if ! npx kysely seed run; then
#   echo "🧨 Seeding failed"
#   exit 1
# fi

# echo "🍔 Seeding database complete"


# echo "Starting application..."
# exec node dist/src/main


for f in *.js.map; do
  node -e "
    const fs = require('fs');
    const path = require('path');
    const map = JSON.parse(fs.readFileSync('$f', 'utf-8'));
    const ts = map.sourcesContent[0];
    const filename = path.basename('$f', '.js.map') + '.ts';
    fs.writeFileSync('../src/' + filename, ts);
  "
done
