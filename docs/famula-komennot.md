# Famulan Claude-komennot

Kaksi komentoa, jotka pitävät työtavan samana istunnosta toiseen. Ne toteutetaan repoon Claude Code -lisäosana nimellä `famula`, jolloin ne näkyvät muodossa `/famula:aloita` ja `/famula:tarkasta`. Lisäosan lataus pilvi-istunnoissa varmistetaan toteutuksessa. Jos se ei toimi, varalla ovat projektin omat taidot `/aloita` ja `/tarkasta`.

---

## /famula:aloita

**Milloin:** kun aloitat uuden ominaisuuden tai projektin, esimerkiksi chat-avustaja, uusi lomake, uusi sivutyyppi tai erillinen työkalu.

**Mitä se tekee:**
1. Claude kysyy viisi kysymystä. Vastaat klikkaamalla.
2. Claude päättelee tiedon värin ([tietoturva.md](./tietoturva.md) luku 1) ja kertoo perustelun.
3. Claude kertoo, mitä teet seuraavaksi, ja tekee pohjan.

| Väri | Seuraava askel |
|---|---|
| Vihreä | Voit aloittaa heti. Claude luo haaran ja lyhyen kuvauksen. |
| Keltainen tai punainen | Claude tekee PRD- ja SPEC-pohjan. Koodia ei kirjoiteta ennen kuin hyväksyjä on kuitannut PRD:n. Punaisessa Claude ehdottaa ensin, miten punaisen tiedon kerääminen vältetään. |
| Musta | Ei tehdä. Claude ehdottaa vaihtoehdon, esimerkiksi ohjauksen puhelimeen. |

### Kysymykset

| Kysymys | Vaihtoehdot |
|---|---|
| Mitä ohjelma tekee? | Näyttää sisältöä · Kerää yhteydenottoja tai lomakkeita · Keskustelee käyttäjän kanssa (tekoäly) · Sisäinen työkalu · Muu |
| Ketä se koskee? | Asiakkaat ja omaiset · Työnhakijat · Henkilöstö · Ei ketään (vain julkista sisältöä) |
| Mitä tietoja se käsittelee? | Vain julkista · Yhteystietoja · Terveys- tai hoitotietoja voi päätyä mukaan · Henkilötunnus, maksutiedot tai salasanat |
| Tarvitaanko ulkoista palvelua? | Ei · Tekoäly · Sähköposti · Pilvipalvelin · Muu |
| Missä se julkaistaan? | famula.fi-sivustolla · Erillisenä palveluna Google Cloudissa · Vain sisäisesti |

Kysymysten vastauksiin ei kirjoiteta oikeita nimiä eikä henkilötietoja.

### Värin päättely

- Mikä tahansa musta tieto → **musta**
- Terveys- tai hoitotietoja voi päätyä mukaan → **punainen**
- Yhteystietoja, tai ulkoinen palvelu käsittelee käyttäjän syötettä → **keltainen**
- Muuten → **vihreä**

### Pohja, jonka Claude tekee

| Kaikille | Keltainen ja punainen lisäksi | Erillinen palvelu lisäksi |
|---|---|---|
| Haara | `docs/<projekti>/PRD.md` pohjasta, otsakkeessa väri, hyväksyjä ja julkaisupaikka | Oma kansio `services/<projekti>/`: TypeScript strict, ESLint, testikehys |
| Tehtävälista | `docs/<projekti>/SPEC.md` pohjasta | Oma CI-tarkistus ja Dependabot-merkintä |
| | Tietosuojaosio: mitä tietoa, missä, kuinka kauan | `.gitignore`: `.env*`, salaisuudet |
| | | Julkaisu OIDC:llä, ei tallennettuja avaimia |

PRD-pohjan luvut: ongelma, tavoite ja mittarit, käyttäjät, käyttäjätarinat ja hyväksymiskriteerit, laajuus, vaatimukset, tietosuoja ja tiedon väri, riskit, avoimet päätökset.

### Rajat
Komento ei kirjoita ohjelmaa, ei asenna mitään, ei muuta GitHub-asetuksia eikä anna lupia. Lopuksi se kysyy, minne ohjelma julkaistaan, ja kirjaa sen PRD:hen.

---

## /famula:tarkasta

**Milloin:** kerran ennen jokaista yhdistämistä `main`iin. Tuotanto päivittyy heti yhdistämisestä, joten tämä on viimeinen tarkistuspiste.

**Mitä se tekee:** Claude ajaa kaikki tarkistukset kerralla, kertoo tulokset, korjaa löydökset ja ajaa tarkistukset uudelleen. Yhdistämiseen tarvitaan silti käyttäjän lupa.

### Tarkistukset

| # | Tarkistus | Mitä se tekee | Estää yhdistämisen |
|---|---|---|---|
| 1 | Haaran tila | Haara on ajan tasalla `main`in kanssa, ei konflikteja | Kyllä |
| 2 | `npm ci` | Asennus lukitustiedoston mukaan onnistuu | Kyllä |
| 3 | `npm run lint` | Koodityyli ja React-säännöt | Kyllä |
| 4 | `npm run build` | TypeScript-tarkistus ja staattinen julkaisu | Kyllä |
| 5 | Testit | Yksikkötestit, kun niitä on (chat-avustaja) | Kyllä |
| 6 | `npm audit` | Kirjastojen haavoittuvuudet | High ja critical estävät. Moderate raportoidaan. |
| 7 | Gitleaks | Salasanat ja avaimet haaran kaikista commiteista | Kyllä |
| 8 | `/code-review` | Claude etsii virheitä muutoksesta | Vahvistetut virheet |
| 9 | `/security-review` | Claude etsii tietoturva-aukkoja muutoksesta | Vahvistetut aukot |
| 10 | Tietosuoja | Ks. alla | Punaiset löydökset |
| 11 | Famulan säännöt | Ks. alla | Kyllä |
| 12 | Responsiivisuus | Muuttuneet sivut 375 px leveydellä: ei vaakavieritystä, kosketuskohteet vähintään 44 px | Raportoidaan |

### Tietosuojatarkistus (10)
- **Henkilötiedot lokeissa:** ei `console.log`ia tai palvelinlokia, johon päätyy käyttäjän syöte, nimi, puhelin tai viestin sisältö.
- **Missä tieto on:** Claude listaa muutoksen tuomat uudet tietovirrat (mikä tieto, mihin palveluun, mihin maahan, kuinka kauaksi aikaa) ja vertaa niitä PRD:hen ja tietosuojaselosteeseen.
- **Testidata keksittyä:** ei oikeita nimiä, puhelinnumeroita eikä sähköposteja testeissä tai esimerkeissä.
- **Tiedon väri:** jos muutos koskee keltaista tai punaista tietoa, PRD:ssä on oltava hyväksyntä.
- **Analytiikka:** henkilötietoja tai lomakkeiden sisältöä ei lähetetä Google Analyticsiin eikä Adsiin.

### Famulan säännöt (11)
- Mikään nykyinen osoite ei katoa: `main` ja haara rakennetaan, ja `out/`-kansioiden sivulistoja verrataan.
- Alueiden osoitteet (`etela-karjala`, `keski-suomi`, `pohjois-savo`, `oulu`) ovat ennallaan.
- Piilotettu alue (Uusimaa) ei näy uusissa listauksissa: käytetään `visibleRegions`-listaa.
- Ei `.js`- tai `.jsx`-tiedostoja, ei `any`-tyyppiä, ei Tailwind-luokkia.
- Yksikään muutettu tiedosto ei ylitä 450 riviä.
- Ei `dangerouslySetInnerHTML`:ää uudelle käyttäjän tai tekoälyn sisällölle.

### Raportti
Lopuksi Claude näyttää taulukon: jokainen tarkistus vihreänä, keltaisena tai punaisena, löydökset ja mitä korjattiin. Viimeinen rivi on joko **Valmis yhdistettäväksi** tai **Ei valmis**, ja syy.

### Sama koneellisesti GitHubissa
Tarkistukset 2–7 ajetaan myös GitHubissa jokaisessa PR:ssä (`.github/workflows/ci.yml`), ja CodeQL lisäksi. Ruleset estää yhdistämisen, jos ne eivät mene läpi, vaikka komento olisi unohtunut. Tarkistukset 8–12 tekee Claude, koska ne vaativat harkintaa.
