# Toteutussuunnitelma: tietoturvaperusta ja chat-avustaja

| | |
|---|---|
| Tila | Luonnos, odottaa hyväksyntää. Koodia ei kirjoiteta ennen hyväksyntää. |
| Päivitetty | 4.12.2026 |
| Haara | Työ tehdään haarassa ja yhdistetään mainiin vasta, kun `/famula:tarkasta` on mennyt läpi ja käyttäjä on antanut luvan. |

Repo on **julkinen**. Kaikki tähän kansioon kirjoitettu näkyy kenelle tahansa, joten näissä dokumenteissa ei ole asiakastietoja, salaisuuksia eikä sisäisiä lukuja.

## Dokumentit

| Dokumentti | Sisältö |
|---|---|
| [tietoturva.md](./tietoturva.md) | Tietoturvasäännöt, tiedon värit ja GitHub-asetukset |
| [famula-komennot.md](./famula-komennot.md) | Komennot `/famula:aloita` ja `/famula:tarkasta` |
| [chatbot/PRD.md](./chatbot/PRD.md) | Chat-avustajan tuotevaatimukset: mitä ja miksi |
| [chatbot/SPEC.md](./chatbot/SPEC.md) | Chat-avustajan tekninen kuvaus: miten |

## Järjestys

Tietoturvaperusta tehdään ensin, koska chat-avustaja tuo sivustolle ensimmäisen palvelinosan, salaisuudet ja henkilötietoja. Perustan pitää olla kunnossa ennen sitä.

### Vaihe 1: Tietoturvaperusta (vihreä, ei henkilötietoja)

| # | Tehtävä | Kuka | Tila |
|---|---|---|---|
| 1.1 | Tietoturvasäännöt ja tiedon värit `CLAUDE.md`:hen ([tietoturva.md](./tietoturva.md) luvut 1–2) | Claude | [ ] |
| 1.2 | PR-tarkistukset: `.github/workflows/ci.yml` (lint, build, npm audit, Gitleaks) | Claude | [ ] |
| 1.3 | Dependabot-asetukset: `.github/dependabot.yml` (npm ja GitHub Actions) | Claude | [ ] |
| 1.4 | Julkaisun korjaukset: Node 22, `npm ci`, actionit kiinnitetty versioon (SHA) | Claude | [ ] |
| 1.5 | `cross-spawn`-haavoittuvuuden korjaus (npm audit: critical, kehitysriippuvuus) | Claude | [ ] |
| 1.6 | `SECURITY.md`: miten haavoittuvuudesta ilmoitetaan | Claude | [ ] |
| 1.7 | Komennot `/famula:aloita` ja `/famula:tarkasta` ([famula-komennot.md](./famula-komennot.md)) | Claude | [ ] |
| 1.8 | GitHub-asetukset käyttöliittymästä ([tietoturva.md](./tietoturva.md) luku 4) | Heikki, Claude ohjeistaa | [ ] |
| 1.9 | Ensimmäinen `/famula:tarkasta`, korjaukset, yhdistäminen luvalla | Claude + Heikki | [ ] |

### Vaihe 2: Chat-avustajan taustapalvelu (keltainen, vaatii hyväksynnän)

| # | Tehtävä | Kuka | Tila |
|---|---|---|---|
| 2.0 | PRD:n ja SPECin hyväksyntä, avoimet päätökset ([PRD](./chatbot/PRD.md) luku 9) | Hyväksyjä | [ ] |
| 2.1 | Testikehys (Vitest) taustapalvelulle | Claude | [ ] |
| 2.2 | Tietopohjan rakentaminen sivuston datasta | Claude | [ ] |
| 2.3 | Alueen tunnistus paikkakunnasta, yksikkötestit | Claude | [ ] |
| 2.4 | Keskustelurajapinta: Gemini, järjestelmäohje, rajat | Claude | [ ] |
| 2.5 | Yhteydenottopyynnön vastaanotto ja sähköposti aluevetäjälle | Claude | [ ] |
| 2.6 | Väärinkäytön esto: käyttörajat, syötteen tarkistus, roskapostin esto | Claude | [ ] |

### Vaihe 3: Chat-ikkuna sivustolle

| # | Tehtävä | Kuka | Tila |
|---|---|---|---|
| 3.1 | Chat-painike ja -ikkuna, puhelin ja tietokone, saavutettavuus | Claude | [ ] |
| 3.2 | Yhteydenottolomake keskustelussa | Claude | [ ] |
| 3.3 | Tekoälymerkintä ja tietosuojateksti | Claude | [ ] |
| 3.4 | Kytkin, jolla botin saa pois päältä ilman uutta julkaisua | Claude | [ ] |

### Vaihe 4: Pilviympäristö ja julkaisu

| # | Tehtävä | Kuka | Tila |
|---|---|---|---|
| 4.1 | Google Cloud -projekti, laskutus, budjettihälytys | Heikki, Claude ohjeistaa | [ ] |
| 4.2 | Julkaisu GitHubista ilman tallennettua salasanaa (OIDC) | Claude ohjeistaa, Heikki hyväksyy | [ ] |
| 4.3 | Sähköpostin lähetyslaatikko ([SPEC](./chatbot/SPEC.md) luku 6) | Heikki | [ ] |
| 4.4 | Testiympäristö: botti näkyy vain osoitteella `?botti=1` | Claude | [ ] |

### Vaihe 5: Testaus ja hyväksyntä

| # | Tehtävä | Kuka | Tila |
|---|---|---|---|
| 5.1 | Automaattinen testisarja, noin 40 kysymystä ([SPEC](./chatbot/SPEC.md) luku 10) | Claude | [ ] |
| 5.2 | Ihmisen tarkastus: Paulus tai Valma käy vastaukset läpi | Paulus / Valma | [ ] |
| 5.3 | Testipyynnöt kaikille neljälle alueelle, aluevetäjä vahvistaa saaneensa | Aluevetäjät | [ ] |
| 5.4 | Tietosuojaselosteen päivitys | Heikki, Claude luonnostelee | [ ] |
| 5.5 | `/famula:tarkasta` ja julkaisulupa | Claude + hyväksyjä | [ ] |

### Vaihe 6: Julkaisu ja seuranta

| # | Tehtävä | Kuka | Tila |
|---|---|---|---|
| 6.1 | Botti näkyviin kaikille | Claude luvalla | [ ] |
| 6.2 | Kuukauden seuranta: pyynnöt, kulut, virheet | Heikki | [ ] |

## Työmääräarvio

| Vaihe | Claude | Teiltä |
|---|---|---|
| 1 | puoli päivää | noin 1 h GitHub-asetuksiin |
| 2–3 | 1–2 päivää | päätökset |
| 4 | muutama tunti | noin 1–2 h Google Cloud -asetuksiin |
| 5 | puoli päivää | 2–3 h testaukseen |
