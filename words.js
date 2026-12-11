// Woordenlijst: elk kaartje = [1-punt woord, 3-punten woord].
// Regels voor een goed kaartje:
//  1. Het 1-punt woord staat LETTERLIJK in het 3-punten woord (paard -> paradepaard).
//     Dus niet peer -> perenboom of aap -> apenkooi.
//  2. Er is een herkenbaar verband; figuurlijk mag (bus -> brievenbus, ster -> zeester,
//     wolk -> wolkenkrabber), puur toeval in de letters niet (kok -> kokosnoot, kat -> katapult).
//  3. Bekende, leuke woorden; liever wolkenkrabber dan regenwolk.
// Controleer regel 1 met: node check-words.js
// Voeg gerust eigen kaartjes toe (familiegrappen werken het best!).
window.DECKS = {
  nl: [
    ["paard", "paradepaard"], ["hond", "waakhond"], ["kat", "kattenbak"], ["vis", "zwaardvis"],
    ["boom", "kerstboom"], ["huis", "poppenhuis"], ["deur", "draaideur"], ["bal", "sneeuwbal"],
    ["ster", "zeester"], ["maan", "volle maan"], ["zon", "zonnebril"], ["regen", "regenboog"],
    ["sneeuw", "sneeuwpop"], ["ijs", "ijsbeer"], ["water", "waterval"], ["vuur", "vuurtoren"],
    ["berg", "ijsberg"], ["zee", "zeemeermin"], ["boot", "reddingsboot"], ["trein", "spooktrein"],
    ["auto", "autowasstraat"], ["fiets", "bakfiets"], ["bus", "brievenbus"], ["brood", "broodrooster"],
    ["kaas", "kaasschaaf"], ["melk", "chocolademelk"], ["ei", "paasei"], ["appel", "appeltaart"],
    ["peer", "stoofpeer"], ["koek", "pannenkoek"], ["soep", "soepballetje"], ["thee", "theezakje"],
    ["koffie", "koffieboon"], ["suiker", "suikerspin"], ["peper", "pepernoot"], ["drop", "dropveter"],
    ["pizza", "pizzaoven"], ["patat", "patatje oorlog"], ["hand", "handschoen"], ["voet", "voetbal"],
    ["neus", "neushoorn"], ["oor", "oorbel"], ["oog", "oogappel"], ["tand", "tandenborstel"],
    ["haar", "haarlak"], ["hoofd", "hoofdpijn"], ["hart", "hartslag"], ["buik", "buikspreker"],
    ["rug", "rugzak"], ["arm", "armband"], ["vinger", "vingerhoed"], ["kop", "kopstoot"],
    ["muis", "vleermuis"], ["kip", "kippenvel"], ["varken", "spaarvarken"], ["eend", "badeend"],
    ["aap", "klimaap"], ["beer", "teddybeer"], ["leeuw", "leeuwentemmer"], ["wolf", "weerwolf"],
    ["vos", "vossenjacht"], ["slang", "ratelslang"], ["spin", "spinnenweb"], ["bij", "bijenkorf"],
    ["mier", "miereneter"], ["vlieg", "vliegenmepper"], ["uil", "uilskuiken"], ["haai", "haaienvin"],
    ["koning", "Koningsdag"], ["prins", "kikkerprins"], ["kroon", "kroonjuweel"], ["ridder", "riddertoernooi"],
    ["heks", "heksenketel"], ["draak", "de draak steken"], ["piraat", "Piet Piraat"], ["spook", "spookrijder"],
    ["school", "schoolreisje"], ["boek", "kookboek"], ["pen", "pennenzak"], ["krijt", "stoepkrijt"],
    ["les", "zwemles"], ["bed", "stapelbed"], ["stoel", "schommelstoel"], ["tafel", "tafeltennis"],
    ["bank", "bankstel"], ["kast", "koelkast"], ["lamp", "zaklamp"], ["klok", "koekoeksklok"],
    ["spiegel", "spiegelei"], ["bad", "zwembad"], ["zeep", "zeepbel"],
    ["schoen", "schoenlepel"], ["sok", "sokpop"], ["jas", "regenjas"], ["hoed", "hoge hoed"],
    ["broek", "zwembroek"], ["muts", "slaapmuts"], ["bril", "duikbril"], ["ring", "trouwring"],
    ["tas", "boodschappentas"], ["sleutel", "sleutelbos"], ["slot", "fietsslot"], ["bel", "fietsbel"],
    ["band", "lekke band"], ["weg", "snelweg"], ["brug", "ophaalbrug"], ["molen", "windmolen"],
    ["kerk", "kerkklok"], ["toren", "kerktoren"], ["markt", "vlooienmarkt"], ["winkel", "winkelwagen"],
    ["geld", "zakgeld"], ["post", "postduif"], ["brief", "liefdesbrief"], ["kaart", "schatkaart"],
    ["foto", "pasfoto"], ["film", "filmster"], ["lied", "slaapliedje"], ["dans", "stoelendans"],
    ["feest", "feestbeest"], ["cadeau", "cadeaupapier"], ["kaars", "kaarsvet"], ["kerst", "kerstman"],
    ["haas", "paashaas"], ["kind", "kinderwagen"], ["baby", "babyfoon"], ["moeder", "moederdag"],
    ["vader", "vaderdag"], ["dokter", "Dokter Bibber"], ["brand", "brandweerman"], ["politie", "politieauto"],
    ["dief", "winkeldief"], ["boer", "boerenkool"], ["kok", "koksmuts"], ["bakker", "bakkersfiets"],
    ["doel", "doelpunt"], ["sport", "wintersport"], ["ski", "skilift"], ["schaats", "schaatsbaan"],
    ["tent", "tentharing"], ["kamp", "kampvuur"], ["zand", "zandkasteel"], ["emmer", "vuilnisemmer"],
    ["strand", "strandstoel"], ["golf", "golfbaan"], ["wolk", "wolkenkrabber"], ["wind", "windhond"],
    ["storm", "zandstorm"], ["donder", "donderslag"], ["bliksem", "bliksemafleider"], ["nacht", "nachtmerrie"],
    ["dag", "verjaardag"], ["week", "weekend"], ["jaar", "oudejaarsavond"], ["vork", "hooivork"],
    ["mes", "zakmes"], ["lepel", "pollepel"], ["pan", "koekenpan"], ["pot", "bloempot"],
    ["glas", "vergrootglas"], ["fles", "flessenpost"], ["bord", "bordspel"], ["computer", "computerspel"],
    ["robot", "robotstofzuiger"], ["raket", "raketlancering"], ["planeet", "dwergplaneet"], ["bloem", "zonnebloem"],
    ["tulp", "tulpenbol"], ["gras", "grasmaaier"], ["tuin", "tuinkabouter"], ["bos", "boswachter"],
    ["noot", "walnoot"], ["pinda", "pindakaas"], ["aardbei", "aardbeienjam"], ["citroen", "citroenpers"],
    ["kers", "kersenpit"], ["boon", "sperzieboon"], ["muziek", "muziekdoos"], ["trommel", "trommelvlies"],
    ["gitaar", "luchtgitaar"], ["koe", "koeienbel"], ["schaap", "zwart schaap"], ["slak", "naaktslak"],
  ],
};
