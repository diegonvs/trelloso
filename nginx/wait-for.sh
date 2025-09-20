#!/bin/bash
set -e

host="$1"

until curl --silent http://$host:3000/ > /dev/null 2>&1; do
  echo "Waiting for $host:3000..."
  sleep 1
done

exec "$@"
