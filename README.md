# Simon

Arjen apuri neurokirjon kotiin. Kotinäytölle lisättävä verkkosovellus, joka toimii ilman verkkoa. Kaikki tieto pysyy puhelimessa.

Julkaistu osoitteessa https://sirunen.github.io/simon/ (haara `main`, kansio root). Julkaisuun kysytään aina Kukan lupa.

## Mukana (0.4.0)

- **Nyt**: *Mitä päässä pyörii?* → *Tee vain tämä* → Tehty! / Ei nyt / En pääse alkuun, sekä *Tein tänään*.
- **Lisäosa: Keskeneräiset työt**: kuva (vain puhelimessa), selite, laji, vaihe, seuraava pieni askel, missä työ on, odottaa (kuivuu, katson uusin silmin, odottaa osia), hyllylle, valmis, tallennuspisteet ja aikajana (ennen / nyt). Lisäosan voi kytkeä pois kohdasta *Lisäosat*, jolloin työt pysyvät tallessa.
- **Varmuuskopio**: *Vie* tekee zip-tiedoston (`simon.json` + `kuvat/`). *Tuo* hyväksyy zipin ja vanhat .json-kopiot. Tuonti lisää nykyisten joukkoon eikä kirjoita yli vanhemmalla.

## Rakenne

- `index.html`: koko sovellus yhdessä tiedostossa (tyylit, näkymät, logiikka).
- `sw.js`: toimii ilman verkkoa. Näyttää tallennetun kopion ja hakee uuden taustalla, joten päivitys näkyy toisella avauskerralla.
- Tiedot ovat selaimen IndexedDB:ssä:
  - `simon` → `loki`: Nyt-näkymän kirjaukset.
  - `simon-tyot` → `tyot`, `pisteet` (tallennuspisteet), `kuvat` (pikkukuva 640 px) ja `isot` (2048 px). Lisäosalla on oma kanta, joten se ei koske lokiin.
- Jokaisella rivillä on UUID, `muokattu`-aikaleima ja poisto pelkkänä merkintänä, jotta synkronointi on myöhemmin helppo lisätä.

---

© 2026 Sirunen. Kaikki oikeudet pidätetään.
