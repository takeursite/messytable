#!/bin/sh
# Выкладывает папку dist/ на GitHub Pages (ветка gh-pages).
# Сначала закоммитьте изменения, затем: ./publish.sh
set -e
cd "$(dirname "$0")"
git push origin main
git subtree push --prefix dist origin gh-pages
