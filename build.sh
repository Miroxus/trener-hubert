#!/bin/sh
# Pakiet do Cloudflare Pages. GitHub Pages korzysta bezpośrednio z katalogu głównego.
set -eu
mkdir -p dist
cp index.html style.css hubert.webp favicon.png anton.ttf Anton-LICENSE.txt dist/
