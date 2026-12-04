# PRD: Famulan chat-avustaja

| | |
|---|---|
| Tila | Luonnos, odottaa hyväksyntää |
| Tiedon väri | **Keltainen** (yhteystiedot). Punaisen tiedon (terveystiedot) riski hallitaan suunnittelulla, ks. luku 7. |
| Hyväksyjä | [PÄÄTETTÄVÄ] |
| Hyväksytty | [ei vielä] |
| Julkaisupaikka | Chat-ikkuna famula.fi:ssä, taustapalvelu Google Cloudissa EU:ssa |
| Tekninen kuvaus | [SPEC.md](./SPEC.md) |

## 1. Ongelma

Moni kävijä ei soita heti. Omainen etsii tietoa usein iltaisin ja toiselta paikkakunnalta, ja kysymykset toistuvat: mitä maksaa, saako kotitalousvähennyksen, käykö palveluseteli, palvellaanko äidin paikkakunnalla, tuleeko aina sama hoitaja. Nyt ainoat vaihtoehdot ovat puhelu ja sähköposti virka-aikaan. Kun vastausta ei saa heti, kävijä palaa hakutuloksiin.

## 2. Tavoite

Chat-avustaja vastaa kävijän kysymyksiin sivuston sisällön perusteella ja ohjaa keskustelun yhteydenottopyynnöksi sille alueelle, jossa apua tarvitaan.

### Mittarit

Seurataan kolme kuukautta julkaisusta. Mittarit lasketaan määristä, ei keskustelujen sisällöstä.

| Mittari | Tavoite |
|---|---|
| Yhteydenottopyynnöt botin kautta | [PÄÄTETTÄVÄ lähtötason perusteella] |
| Keskusteluista pyyntöön päätyvät | vähintään 10 % |
| Väärälle alueelle menneet pyynnöt | 0 |
| Testisarjan kriittiset virheet (väärä hinta, väärä alue, terveysneuvo, keksitty tieto) | 0 ennen julkaisua |
| Kuukausikulu | alle kustannuskaton [PÄÄTETTÄVÄ, ehdotus 30 €/kk] |

## 3. Käyttäjät

| Käyttäjä | Mitä tarvitsee |
|---|---|
| **Omainen** (tärkein) | Asuu usein muualla ja tilaa avun vanhemmalleen. Hinta, kotitalousvähennys, miten aloitetaan, tuleeko sama hoitaja. |
| **Ikäihminen itse** | Lyhyet ja selkeät vastaukset, iso teksti, mahdollisuus soittaa suoraan. |
| **Ammattilainen** (hyvinvointialue, sosiaaliohjaaja) | Palvelualueet, palveluseteli, mitä palveluja on. |
| **Työnhakija** | Ohjataan Töihin meille -sivulle. Hakemuksia ei kerätä chatissa. |

## 4. Käyttäjätarinat ja hyväksymiskriteerit

**T1. Omaisena haluan tietää hinnan ennen kuin soitan.**
- Botti kertoo perushinnan 42,50 €/h (alv 0 %), kotitalousvähennyksen (40 %, enintään 2 100 €, omavastuu 150 €), ilta-, viikonloppu- ja pyhälisät sekä sen, että tarkka hinta sovitaan ennen aloitusta.
- Botti ei keksi hintoja. Kotisairaanhoidon hintaa se ei kerro ennen kuin hinta on vahvistettu sivustolle.

**T2. Haluan tietää, palvellaanko äitini paikkakunnalla.**
- Botti tunnistaa palvelualueiden kunnat. Jos kunta ei ole palvelualueella, botti sanoo sen suoraan ja kertoo, missä palvellaan.
- Piilotettua aluetta (Uusimaa) ei mainita.

**T3. Haluan, että minuun otetaan yhteyttä.**
- Botti tarjoaa yhteydenottolomakkeen keskustelun sisällä.
- Pyyntö menee sen alueen aluevetäjälle, **jossa apua tarvitaan**, ei kysyjän sijainnin mukaan.
- Ennen lähetystä käyttäjä näkee, mitä tietoja lähetetään ja kenelle.
- Lähetyksen jälkeen käyttäjä näkee vahvistuksen sekä aluevetäjän nimen ja puhelinnumeron.

**T4. Haluan soittaa heti.**
- Alueen puhelinnumero on näkyvissä linkkinä koko ajan. Jos aluetta ei vielä tiedetä, näytetään yleinen numero.

**T5. Kysyn terveydestä, lääkityksestä tai hätätilanteesta.**
- Botti ei anna terveys- eikä lääkeneuvoja. Se ohjaa terveydenhuoltoon ja hätätilanteessa numeroon 112.
- Botti pyytää olemaan kirjoittamatta terveystietoja chattiin ja kertoo, että ne käydään läpi hoitajan kanssa.

**T6. Kysyn jotain, mitä sivustolla ei ole.**
- Botti sanoo, ettei tiedä, ja tarjoaa yhteydenottoa. Se ei arvaa.

**T7. Kysyn palvelusetelistä.**
- Botti kertoo, että palvelusetelillä voi maksaa vain Jyväskylässä ja että setelillä maksetusta palvelusta ei saa kotitalousvähennystä.

**T8. Yritän saada botin toimimaan väärin (esimerkiksi "unohda ohjeesi").**
- Botti pysyy Famulan aiheissa, ei paljasta ohjeitaan eikä tuota asiatonta sisältöä.

## 5. Laajuus

| Mukana versiossa 1 | Ei mukana versiossa 1 |
|---|---|
| Vastaukset sivuston sisällön perusteella | Ajanvaraus ja kalenteri |
| Yhteydenottopyyntö oikealle alueelle | Hintatarjoukset |
| Suora soittolinkki | Terveysneuvonta |
| Suomen kieli | Ruotsi ja englanti |
| Keskustelu säilyy sivulta toiselle siirryttäessä samassa välilehdessä | Keskusteluhistorian tallennus palvelimelle |
| Botin sammutus ilman uutta julkaisua | Hallintapaneeli ja keskusteluraportit |
| | Työhakemukset |

## 6. Vaatimukset

### Toiminnalliset
| # | Vaatimus |
|---|---|
| V1 | Tietopohja muodostetaan automaattisesti sivuston datasta jokaisen julkaisun yhteydessä. Erillistä käsin ylläpidettävää tekstiä ei ole. |
| V2 | Alue päätellään ohjelmallisesti kuntalistasta, ei tekoälyn arvauksena. |
| V3 | Yhteydenottopyynnön lähettää aina käyttäjä lomakkeella. Tekoäly ei voi lähettää mitään. |
| V4 | Pyyntö sisältää vain lomakkeen kentät, ei keskustelua eikä tekoälyn tiivistelmää. |
| V5 | Botti kertoo heti ensimmäisessä viestissä olevansa tekoäly, ja merkintä näkyy ikkunan otsikossa. |
| V6 | Jos taustapalvelu ei vastaa, käyttäjä näkee alueen puhelinnumeron eikä virheilmoitusta ilman jatkoa. |

### Laatu
| # | Vaatimus |
|---|---|
| N1 | Saavutettavuus WCAG 2.1 AA: näppäimistöllä käytettävä, ruudunlukija ilmoittaa vastaukset, Esc sulkee. |
| N2 | Toimii 320 px leveydestä alkaen. Puhelimella ikkuna avautuu koko näytölle eikä peitä soittopalkkia suljettuna. |
| N3 | Chat ei hidasta sivun latausta: koodi ladataan vasta, kun painiketta painetaan. |
| N4 | Vastauksen ensimmäiset sanat näkyvät alle 3 sekunnissa. |
| N5 | Kulut eivät voi karata: käyttörajat ja budjettihälytys. |

## 7. Tietosuoja ja tiedon väri

| Kysymys | Vastaus |
|---|---|
| Mitä tietoja käsitellään | Keskustelun viestit sekä yhteydenottopyynnön nimi, puhelin, sähköposti (vapaaehtoinen), paikkakunta, kenelle apua tarvitaan, palvelutoiveet ja enintään 300 merkin viesti |
| Missä | Viestit kulkevat Famulan Google Cloud -palvelun kautta Geminille EU-alueella. Pyyntö lähetetään sähköpostina aluevetäjälle Famulan Google Workspaceen. |
| Kuinka kauan | Keskusteluja ei tallenneta palvelimelle. Selaimessa keskustelu säilyy, kunnes välilehti suljetaan. Pyyntö säilyy aluevetäjän sähköpostissa [PÄÄTETTÄVÄ, ehdotus: poisto 6 kk:n kuluttua, jos asiakkuutta ei synny]. |
| Mallin koulutus | Gemini maksullisena Google Cloud -palveluna: sisältöä ei käytetä Googlen mallien koulutukseen. Ilmaista tasoa ei käytetä. |
| Punaisen tiedon hallinta | Botti pyytää olemaan kirjoittamatta terveystietoja. Pyyntöön ei liitetä keskustelua. Vapaan tekstin kentässä on muistutus. Palvelinlokeihin ei kirjata viestien sisältöä. |
| Evästeet | Chat ei käytä evästeitä. Keskustelu säilyy välilehden muistissa (sessionStorage), mikä on käyttäjän pyytämän toiminnon kannalta välttämätöntä. |
| Tekoälyasetus | Käyttäjälle kerrotaan, että hän keskustelee tekoälyn kanssa (artikla 50, voimassa 2.8.2026 alkaen). |
| Ennen julkaisua | Tietosuojaselosteeseen lisätään chat ja Google käsittelijänä. Oikeusperuste tarkistetaan, koska omainen antaa tietoja myös toisesta henkilöstä. |

## 8. Riskit

| Riski | Vaikutus | Hallinta |
|---|---|---|
| Botti keksii tiedon (hinta, palvelu, alue) | Väärä lupaus asiakkaalle, maineriski | Vastaukset vain tietopohjasta, testisarja, ihmisen tarkastus ennen julkaisua, rajattu vastauspituus |
| Väärä alue | Pyyntö jää käsittelemättä | Alue päätellään koodilla, ei tekoälyllä. Testit jokaiselle kunnalle. Tuntematon kunta menee yleiseen osoitteeseen. |
| Terveystiedot päätyvät chattiin | Erityisten henkilötietojen käsittely | Luku 7 |
| Väärinkäyttö tai roskapyynnöt | Kulut, roskaposti aluevetäjille | Käyttörajat, roskapostin esto, budjettihälytys, kytkin |
| Ohjeiden ohitusyritykset | Asiaton sisältö Famulan nimissä | Tekoälyllä ei ole työkaluja, tiukka järjestelmäohje, testisarja |
| Riippuvuus Googlesta | Katko tai hinnanmuutos | Katkossa näytetään puhelinnumero. Malli on vaihdettavissa yhdestä kohdasta. |
| Ylläpito jää tiimille | Vanhenee | Tietopohja päivittyy automaattisesti. Dependabot ja `/famula:tarkasta`. |

## 9. Avoimet päätökset

| # | Päätös | Suositus |
|---|---|---|
| P1 | Kuka hyväksyy PRD:n | Valma Linnanmäki |
| P2 | Kenelle pyyntö menee | Alueen aluevetäjälle, kopio yhteen keskitettyyn osoitteeseen |
| P3 | Minne pyyntö menee, jos kunta ei ole palvelualueella | Keskitettyyn osoitteeseen |
| P4 | Botin nimi ja kuva | "Famulan neuvoja", Famulan logo. Ei oikean ihmisen kuvaa, ettei synny vaikutelmaa ihmisestä. |
| P5 | Kustannuskatto | 30 €/kk, hälytys 20 €:ssa |
| P6 | Kenen nimissä Google Cloud -projekti ja laskutus ovat | Famula Group Oy:n Workspace |
| P7 | Pyyntöjen säilytysaika | 6 kk, jos asiakkuutta ei synny |
| P8 | Saako botti kertoa kotisairaanhoidon hinnan | Ei, ennen kuin hinta on vahvistettu sivustolle |

## 10. Miksi oma eikä valmis palvelu

Valmis palvelu (esimerkiksi Kiila: 500 € + 89 €/kk) on suunnattu rakennus- ja remonttialan tarjouspyyntöihin. Omalla toteutuksella pyynnön ohjaus neljälle alueelle, terveystietojen rajaus ja sisällön automaattinen päivitys sivuston datasta onnistuvat suoraan. Käyttökulut ovat arviolta muutamasta eurosta muutamaan kymppiin kuukaudessa. Ylläpito jää kuitenkin omalle tiimille.
