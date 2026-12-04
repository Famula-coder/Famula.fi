# Tietoturva: säännöt, tiedon värit ja GitHub-asetukset

Tila: ehdotus. Hyväksynnän jälkeen luvut 1 ja 2 lisätään `CLAUDE.md`:hen, jolloin ne sitovat jokaista Claude-istuntoa.

## 1. Tiedon värit

Jokainen uusi ominaisuus luokitellaan sen mukaan, mitä tietoa se käsittelee. Väri ratkaisee, saako työn aloittaa heti.

| Väri | Mitä tietoa | Esimerkkejä | Saako tehdä |
|---|---|---|---|
| **Vihreä** | Julkinen tieto | Sivuston tekstit, hinnat, aluevetäjien julkiset yhteystiedot, Tietopankki | Kyllä, heti haarassa |
| **Keltainen** | Tavalliset henkilötiedot | Yhteydenottopyynnön nimi, puhelin, sähköposti ja paikkakunta; työnhakijan yhteystiedot | PRD ja hyväksyntä ennen koodia |
| **Punainen** | Erityiset henkilötiedot | Terveys- ja hoitotiedot, toimintakyky, lääkitys, muistisairaus, kotiavaimet ja ovikoodit | Ei sivuston järjestelmiin. Suunnitellaan niin, ettei tietoa kerätä, ja hyväksyjä kuittaa riskin. |
| **Musta** | Ei koskaan | Henkilötunnus, potilasasiakirjat, pankki- ja korttitiedot, salasanat | Ei tehdä. Ohjataan puhelimeen tai asiakastietojärjestelmään. |

Hyväksyjä keltaiselle ja punaiselle: [PÄÄTETTÄVÄ, ehdotus Valma Linnanmäki]. Hyväksyntä kirjataan PRD:n otsakkeeseen päivämäärän kanssa.

## 2. Säännöt

### Repo on julkinen
1. Kaikki commitattu on julkista ja jää historiaan pysyvästi. Repoon ei koskaan tule asiakastietoja, oikeita henkilötietoja, sisäisiä talouslukuja eikä salaisuuksia.
2. Testidata on keksittyä: nimet tyyliin "Testi Asiakas", sähköpostit `@example.com`, puhelinnumerot selvästi keksittyjä (esim. `040 000 0000`). Oikeita asiakaspalautteita käytetään vain sivuston sisällössä luvan kanssa.

### Salaisuudet
3. Avaimia, salasanoja tai tokeneita ei kirjoiteta koodiin, `.env`-tiedostoon repossa, chattiin eikä dokumentteihin.
4. Ensisijaisesti avainta ei ole lainkaan: palvelut tunnistautuvat palvelutilillä ja GitHub-julkaisu OIDC:llä.
5. Jos avain on pakko olla, se säilytetään pilvipalvelun salaisuuksissa (Google Secret Manager tai GitHubin Environment secrets), ei koskaan muualla.
6. Vuotanut avain mitätöidään heti. Pelkkä poisto koodista ei riitä, koska se jää historiaan.

### Henkilötiedot
7. Henkilötietoja ei kirjoiteta lokeihin (`console.log`, pilvipalvelun lokit). Lokiin kirjataan vain tapahtuma, tila, kesto ja määrät, ei viestien sisältöä.
8. Henkilötietoja ei tallenneta, ellei se ole välttämätöntä. Jos tallennetaan, säilytysaika määritellään PRD:ssä.
9. Henkilötiedot pysyvät EU:ssa. Jokaisesta uudesta palvelusta, joka käsittelee henkilötietoja, tarvitaan tietojenkäsittelysopimus, ja tietosuojaseloste päivitetään ennen käyttöönottoa.
10. Analytiikkaan (Google Analytics, Ads) ei lähetetä henkilötietoja eikä lomakkeiden sisältöä.

### Koodi
11. Käyttäjän syöte tarkistetaan palvelimella: pituus, muoto ja sallitut merkit. Selaimen tarkistus on vain käytettävyyttä varten.
12. `dangerouslySetInnerHTML`:ää ei käytetä käyttäjän syötteelle eikä tekoälyn vastauksille. Tekoälyn vastauksen linkit sallitaan vain famula.fi-osoitteisiin sekä `tel:`- ja `mailto:`-linkkeihin.
13. Uusi riippuvuus vaatii perustelun. `npm ci` lukitustiedoston mukaan, ei `npm install` julkaisussa.
14. GitHub Actions: oikeudet minimiin (`permissions`), actionit kiinnitetty commit-SHA:han.

### Tekoäly
15. Käyttäjälle kerrotaan aina, että hän keskustelee tekoälyn kanssa (EU:n tekoälyasetus, artikla 50).
16. Tekoälyllä ei ole työkaluja, jotka muuttavat mitään tai lähettävät mitään. Lähetykset tekee aina käyttäjän oma toiminto, esimerkiksi lomakkeen lähetys.
17. Järjestelmäohjeessa ei ole salaisuuksia. Oletetaan, että käyttäjä saa sen näkyviin.
18. Tekoäly ei anna terveys-, lääke- eikä oikeudellisia neuvoja.

### Yhdistäminen ja julkaisu
19. `main` on tuotanto. Muutos yhdistetään vain PR:llä, kun CI on vihreä ja `/famula:tarkasta` on ajettu.
20. Ei force-pushia `main`iin. Ei yhdistämistä ilman käyttäjän nimenomaista lupaa.

## 3. Nykytila (tarkistettu 4.12.2026)

| Asia | Tila |
|---|---|
| Repo | Julkinen, käyttäjätili (ei organisaatio) |
| `main`-haaran suojaus | Ei sääntöjä. Kuka tahansa kirjoitusoikeudellinen voi pushata suoraan tuotantoon. |
| PR-tarkistukset | Ei ole. Vain julkaisu ajetaan. |
| Julkaisu | OIDC käytössä (hyvä). Node 20, jonka tuki on päättynyt. `npm install` lukitustiedoston sijaan. Actionit versiotageilla, ei SHA:lla. |
| npm audit | 1 kriittinen (`cross-spawn`, kehitysriippuvuus, koskee vain Windowsia) |
| Dependabot, salaisuuksien skannaus, CodeQL | Ei voitu tarkistaa tästä istunnosta. Tarkistetaan käyttöliittymästä. |

## 4. GitHub-asetukset

Julkisessa repossa kaikki alla oleva on ilmaista. Asetukset tehdään GitHubin käyttöliittymässä, koska tämän istunnon GitHub-yhteys ei saa muuttaa niitä. Claude ohjeistaa vaihe vaiheelta.

### Pakolliset

| Suojaus | Mitä se tekee | Missä |
|---|---|---|
| Dependabot alerts ja security updates | Kertoo, jos kirjastosta löytyy tietoturva-aukko, ja tekee korjauksen valmiiksi PR:ksi | Settings → Advanced Security |
| Dependabot version updates | Pitää kirjastot ja actionit ajan tasalla viikoittain | `.github/dependabot.yml` (Claude tekee) |
| Secret scanning ja push protection | Pysäyttää pushin, jos siinä on avain. Etsii myös vanhasta historiasta. | Settings → Advanced Security |
| CodeQL (default setup) | Lukee koodin ja etsii tietoturva-aukkoja jokaisesta PR:stä | Settings → Advanced Security |
| Ruleset `main`-haaralle | PR pakollinen, CI:n pitää mennä läpi, ei force-pushia, ei poistoa | Settings → Rules → Rulesets |
| Actionsin oletusoikeudet | Workflowt saavat oletuksena vain lukuoikeuden | Settings → Actions → General |
| Julkaisuympäristö | `github-pages`-ympäristöön saa julkaista vain `main`ista | Settings → Environments |
| Private vulnerability reporting | Ulkopuolinen voi ilmoittaa haavoittuvuudesta yksityisesti | Settings → Advanced Security |
| Kaksivaiheinen tunnistautuminen | Famula-coder-tilille passkey tai todennussovellus | Tilin asetukset |

### Suositeltavat

| Suojaus | Mitä se tekee |
|---|---|
| Automatically delete head branches | Siistii yhdistetyt haarat pois |
| Henkilökohtaiset tokenit | Vain fine-grained, vain tähän repoon, vanhenevat 90 päivässä |
| Sovellusten pääsy | Tarkistetaan, mitkä GitHub-sovellukset pääsevät repoon, ja poistetaan tarpeettomat |
| OIDC Google Cloudiin | Chat-avustajan julkaisu kirjautuu Google Cloudiin ilman tallennettua avainta (vaihe 4) |

### Huomio yhden käyttäjän tilistä
Ruleset voi vaatia hyväksyvän katselmoinnin, mutta omaa PR:ää ei voi itse hyväksyä. Siksi hyväksyntöjen määrä on 0 ja suojaus perustuu siihen, että PR ja vihreä CI ovat pakollisia. Jos Paulus tai Valma saa oman GitHub-tunnuksen, vaatimukseksi voidaan asettaa yksi hyväksyntä.
