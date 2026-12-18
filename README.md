# Simon

Arjen apuri neurokirjon kotiin. Kotinäytölle lisättävä verkkosovellus, joka toimii ilman verkkoa. Kaikki tieto pysyy puhelimessa.

Julkaistu osoitteessa https://sirunen.github.io/simon/ (haara `main`, kansio root). Julkaisuun kysytään aina Kukan lupa.

## Mukana (0.5.0)

- **Nyt**: *Mitä päässä pyörii?* → *Tee vain tämä* → Tehty! / Ei nyt / En pääse alkuun, sekä *Tein tänään*.
- **Lisäosa: Keskeneräiset työt**: kuva (vain puhelimessa), selite, laji, vaihe, seuraava pieni askel, missä työ on, odottaa (kuivuu, katson uusin silmin, odottaa osia), hyllylle, valmis, tallennuspisteet ja aikajana (ennen / nyt). Lisäosan voi kytkeä pois kohdasta *Lisäosat*, jolloin työt pysyvät tallessa.
- **Lisäosa: Missä on?**
  - *Arkitavarat*: päivittäin katoavat (avaimet, lompakko, silmälasit…) saavat kodin ja kodin kuvan. *En löydä* käy paikat läpi yksi kerrallaan: minne laitoit sen, sen koti, mistä se on ennen löytynyt ja lopuksi yleiset piilopaikat. *Laitoin sen tänne* muistaa poikkeavan paikan. Kun tavara löytyy kolmannen kerran samasta paikasta, Simon ehdottaa sitä kodiksi (*kasa on ehdotus*).
  - *Stash*: laatikot (B001, B002…) kuvalla, paikalla ja hakusanoilla. Tavarat kirjataan laatikkoon. Kun laatikko siirtyy, sen tavarat kulkevat mukana.
  - Yksi haku kaikesta: arkitavarat, Stash ja keskeneräiset työt. Työkortti kertoo laatikkoviitteen (B001) nykyisen paikan. Löydöt ja Stash-työ näkyvät *Tein tänään* -listassa.
- **Varmuuskopio** (muoto 4): *Vie* tekee zip-tiedoston (`simon.json` + `kuvat/`). *Tuo* hyväksyy zipin ja vanhat .json-kopiot. Tuonti lisää nykyisten joukkoon eikä kirjoita yli vanhemmalla.

## Rakenne

- `index.html`: koko sovellus yhdessä tiedostossa (tyylit, näkymät, logiikka).
- `sw.js`: toimii ilman verkkoa. Näyttää tallennetun kopion ja hakee uuden taustalla, joten päivitys näkyy toisella avauskerralla.
- Tiedot ovat selaimen IndexedDB:ssä:
  - `simon` → `loki`: Nyt-näkymän kirjaukset.
  - `simon-tyot` → `tyot`, `pisteet` (tallennuspisteet), `kuvat` (pikkukuva 640 px) ja `isot` (2048 px).
  - `simon-missa` → `tavarat`, `havainnot` (löytyi / laitoin), `laatikot`, `stash` (laatikoiden tavarat), `kuvat` ja `isot`.
  - Jokaisella lisäosalla on oma kanta, joten ne eivät koske lokiin eivätkä toisiinsa.
- Jokaisella rivillä on UUID, `muokattu`-aikaleima ja poisto pelkkänä merkintänä, jotta synkronointi on myöhemmin helppo lisätä.

---

© 2026 Sirunen. Kaikki oikeudet pidätetään.
