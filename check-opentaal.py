#!/usr/bin/env python3
"""Controleert of elk Nederlands woord in words.js voorkomt in de OpenTaal-woordenlijst
(https://github.com/OpenTaal/opentaal-wordlist), de lijst achter de Nederlandse spellingcontrole
van o.a. LibreOffice en Firefox. Woordgroepen ("pijl en boog") worden per woord gecontroleerd.

Gebruik: python3 check-opentaal.py   (downloadt de lijst eenmalig naar .opentaal.txt)
"""
import os, re, sys, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(HERE, '.opentaal.txt')
URL = 'https://raw.githubusercontent.com/OpenTaal/opentaal-wordlist/master/wordlist.txt'

if not os.path.exists(CACHE):
    print('OpenTaal-lijst downloaden...')
    urllib.request.urlretrieve(URL, CACHE)
words = set(open(CACHE, encoding='utf-8').read().split('\n'))

js = open(os.path.join(HERE, 'words.js'), encoding='utf-8').read()
nl = js[js.index('nl: ['):js.index('en: [')]
pairs = re.findall(r'\["([^"]+)", "([^"]+)"\]', nl)

bad = 0
for easy, hard in pairs:
    for term in (easy, hard):
        if term in words:
            continue
        # woordgroepen en namen (Piet Piraat): elk woord moet bestaan, hoofdletter mag afwijken
        missing = [w for w in term.split() if w not in words and w.lower() not in words] if ' ' in term else [term]
        if missing:
            print(f'"{term}" (kaartje {easy} / {hard}): niet in OpenTaal: {", ".join(missing)}')
            bad += 1
print(f'{len(pairs)} kaartjes gecontroleerd, {bad} problemen')
sys.exit(1 if bad else 0)
