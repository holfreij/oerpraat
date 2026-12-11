# Oerpraat 🪨

*In English: **Cave Talk**. Switch the language with the NL/EN button.*

Een simpel familie-raadspel voor op je telefoon: leg een woord uit met **alleen woorden van één lettergreep**.
Zeg je een langer woord, gebaar je, of zeg je een woord van het kaartje? Dan krijg je een tik met de knots (zelf te maken: een opgerold tijdschrift of een zwembadnoedel).

- Eén HTML-bestand, geen installatie of account nodig, werkt offline na het eerste bezoek
- Nederlands en Engels (knop NL/EN): de hele app én de kaartjes wisselen mee. Ruim 460 Nederlandse en 120 Engelse kaartjes (`words.js`), zelf aan te vullen; het 3-punten woord bevat het 1-punt woord in dezelfde betekenis (paard → paradepaard)
- 1-punt woord + 3-punten woord per kaartje, timer, Bonk-knop (−1), ongedaan maken, pauze
- Stand wordt bewaard in de browser, ook midden in een beurt; menu (⚙️) om tussendoor instellingen te wijzigen of te stoppen
- Licht en donker thema (volgt je telefoon, of kies zelf met 🌓)

## Spelen
Speel direct op **https://holfreij.github.io/oerpraat/**, of open `index.html` in een browser. Op je telefoon: *Toevoegen aan beginscherm* voor een app-gevoel.

## Eigen kaartjes
Voeg regels toe in `words.js`: `["1-punt woord", "3-punten woord"],` en controleer daarna:

- `node check-words.js`: staat het 1-punt woord letterlijk in het 3-punten woord, geen dubbele kaartjes
- `python3 check-opentaal.py`: bestaat elk Nederlands woord volgens de [OpenTaal-woordenlijst](https://github.com/OpenTaal/opentaal-wordlist)

## Licentie
MIT, zie [LICENSE](LICENSE). De woordenlijst is zelf samengesteld; bestaande woorden zijn gecontroleerd met de [OpenTaal-woordenlijst](https://github.com/OpenTaal/opentaal-wordlist).
