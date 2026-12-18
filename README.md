# Simon

Arjen apuri neurokirjon kotiin. Kotinäytölle lisättävä verkkosovellus, joka toimii ilman verkkoa. Kaikki tieto pysyy puhelimessa.

Julkaistu osoitteessa https://sirunen.github.io/simon/ (haara `main`, kansio root). Julkaisuun kysytään aina Kukan lupa.

## Mukana (0.6.1)

- **Nyt**: *Mitä päässä pyörii?* → *Tee vain tämä* → Tehty! / Ei nyt / En pääse alkuun, sekä *Tein tänään*.
- **Kuormasää**: *Millainen sää tänään?* ☀️ ⛅ 🌧️ ⛈️. Valinta palautuu itsestään huomenna. Sade keventää, Myrsky näyttää vain *Hengissä ✓* ja yhden pienen asian. Sää ja pienet teot lasketaan *Tein tänään* -listaan.
- **Turvapiste**: rauhallinen kortti vain, kun edellisestä on viikko ja on tullut uutta. Ei sade- eikä myrskypäivinä, *Ei nyt* siirtää kolmella päivällä.
- **Palaute tiimille**: tyyppi, teksti ja fiilis puhelimen jakovalikon kautta. Ei palvelinta, ei kirjauksia eikä kuvia.
- **Korjaa paikallaan** (0.6.1): kirjauksen, Stash-tavaran, löytöpaikan ja ruoan nimen voi muokata. Napauta riviä → *Muokkaa*.
- **Aloitus**: uusi käyttäjä näkee kolme ruutua ja valitsee lisäosat. Vanhoilta käyttäjiltä aloitus ohitetaan.
- **Lisäosa: Keskeneräiset työt**: kuva (vain puhelimessa), selite, laji, vaihe, seuraava pieni askel, missä työ on, odottaa (kuivuu, katson uusin silmin, odottaa osia), hyllylle, valmis, tallennuspisteet ja aikajana (ennen / nyt). Lisäosan voi kytkeä pois kohdasta *Lisäosat*, jolloin työt pysyvät tallessa.
- **Lisäosa: Missä on?**
  - *Arkitavarat*: päivittäin katoavat (avaimet, lompakko, silmälasit…) saavat kodin ja kodin kuvan. *En löydä* käy paikat läpi yksi kerrallaan: minne laitoit sen, sen koti, mistä se on ennen löytynyt ja lopuksi yleiset piilopaikat. *Laitoin sen tänne* muistaa poikkeavan paikan. Kun tavara löytyy kolmannen kerran samasta paikasta, Simon ehdottaa sitä kodiksi (*kasa on ehdotus*).
  - *Stash*: laatikot (B001, B002…) kuvalla, paikalla ja hakusanoilla. Tavarat kirjataan laatikkoon. Kun laatikko siirtyy, sen tavarat kulkevat mukana.
  - Yksi haku kaikesta: arkitavarat, Stash ja keskeneräiset työt. Työkortti kertoo laatikkoviitteen (B001) nykyisen paikan. Löydöt ja Stash-työ näkyvät *Tein tänään* -listassa.
- **Lisäosa: Mitä syödään?**: ensin jaksaminen (0 / 5 / 15 min), sitten lämmin vai kylmä, sitten yksi ehdotus kerrallaan. Omat ruoat ja turvaruoat ⭐ ensin, *Söit viimeksi* hiljaisena tietona.
- **Turvapisteen tiedosto** (muoto 4): *Tallenna* tekee zip-tiedoston (`simon.json` + `kuvat/`), mukana myös ruoat ja sää. *Tuo* hyväksyy zipin ja vanhat .json-kopiot. Tuonti lisää nykyisten joukkoon eikä kirjoita yli vanhemmalla.

## Rakenne

- `index.html`: koko sovellus yhdessä tiedostossa (tyylit, näkymät, logiikka).
- `sw.js`: toimii ilman verkkoa. Näyttää tallennetun kopion ja hakee uuden taustalla, joten päivitys näkyy toisella avauskerralla.
- Tiedot ovat selaimen IndexedDB:ssä:
  - `simon` → `loki`: Nyt-näkymän kirjaukset.
  - `simon-tyot` → `tyot`, `pisteet` (tallennuspisteet), `kuvat` (pikkukuva 640 px) ja `isot` (2048 px).
  - `simon-missa` → `tavarat`, `havainnot` (löytyi / laitoin), `laatikot`, `stash` (laatikoiden tavarat), `kuvat` ja `isot`.
  - `simon-ruoka` → `ruoat` ja `syonnit`.
  - Kuormasää ja pienet asetukset ovat selaimen `localStorage`ssa (`simon.*`).
  - Jokaisella lisäosalla on oma kanta, joten ne eivät koske lokiin eivätkä toisiinsa.
- Jokaisella rivillä on UUID, `muokattu`-aikaleima ja poisto pelkkänä merkintänä, jotta synkronointi on myöhemmin helppo lisätä.

---

© 2026 Sirunen. Kaikki oikeudet pidätetään.
