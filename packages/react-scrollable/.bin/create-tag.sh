#!/bin/bash

set -euo pipefail

if ! command -v git >/dev/null 2>&1; then
    echo "Error: git is not installed." >&2
    exit 1
fi

if ! command -v node >/dev/null 2>&1; then
    echo "Error: node is not installed." >&2
    exit 1
fi

# Извлекаем name и version
PKG_NAME=$(node -p "require('./package.json').name")
PKG_VERSION=$(node -p "require('./package.json').version")
TAG="${PKG_NAME}@${PKG_VERSION}"

# Подтягиваем теги с сервера
git fetch --tags --quiet

# Проверяем существование тега
if ! git rev-parse "refs/tags/${TAG}" >/dev/null 2>&1; then
  # Создание нового тега, если он ещё не создан
  git tag -a "${TAG}" -m "v${PKG_VERSION}"
  exit 0
fi