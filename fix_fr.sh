#!/bin/bash
# Fix: Add FR translations for howto/faq sections on tap-tempo.net
# The current HTML has hardcoded EN text - replace with data-i18n + add translations

# 1. Add FR translations to the translator
cd ~/bpm-counter

# Find the end of EN translations and add howto/faq keys
tail -30 js/translator.js | head -25

# The file uses an IIFE with translations{en:{...}, fr:{...}}
# Let me check the exact structure
echo "=== structure check ==="
grep -n 'translations\s*=\s*{\|en:\|fr:\|howto\|faq\|terms' js/translator.js | head -20