#!/bin/sh
# Pakiet do Cloudflare Pages. GitHub Pages korzysta bezpośrednio z katalogu głównego.
set -eu
mkdir -p dist/efekty
cp index.html style.css galeria.js hubert.webp favicon.png favicon.svg anton.ttf Anton-LICENSE.txt dist/
cp efekty/*.webp dist/efekty/
