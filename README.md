# Simon

Arjen apuri neurokirjon kotiin. Kotinäytölle lisättävä verkkosovellus, joka toimii ilman verkkoa. Kaikki tieto pysyy puhelimessa.

Julkaistu osoitteessa https://sirunen.github.io/simon/ (haara `main`, kansio root). Julkaisuun kysytään aina Kukan lupa.

## Mukana (0.6.9)

- **0.6.9: Soittolauta paremmaksi** (BETA-040, -041, -042)
  - *Riittää*-näkymässä *← Takaisin Simoniin*.
  - Murinan äänet: *Synthwave* Lohikäärmeen tilalle (vanhat Lohikäärme-soitot soivat Synthwavena), *Tuuli* hiljaisempi ja lähes ilman surinaa, uusi *Enkelikuoro* (kuusi laulajaa, syntyy suodattimilla ilman äänitteitä).
  - *↺ Nollaa* tyhjentää laudan heti, *Kumoa* näkyy 10 s (tai kunnes uusi kerros lisätään).
  - Säädöt: *Korkeus* soittimittain (Matala / Keski / Korkea), *Rumpujen äänet* (Akustinen, 80-luku, Puu), murinan *sävelrajat* viivoina. Korkeus ja rumpusarja tallentuvat soittoon (kentät `o` ja `k`) ja MP3:een, vanhat soitot soivat ennallaan.
  - Korjaus: murinan efektit tallentuvat soittoon myös, kun sormi liikkuu.

- **0.6.8: korjausversio**
  - Missä on? -näkymän Stash-laatikot venyivät kapeiksi sarakkeiksi (0.6.7:n päivän laatikoiden tyyli osui samannimiseen listaan). Korjattu omilla nimillä.
  - Simo-napin tuntuma: värinä (oletuksena päällä; iPhone iOS 18+, Android) ja valinnainen pieni ääni. Asetukset → Ulkoasu → *Simo-napin tuntuma*.
  - Nappien teksti ei maalaudu pitkällä painalluksella.
  - **Soittolauta:** murinalle viisi ääntä (Karhu, Lohikäärme, Kehräys, Robotti, Tuuli) ja yhdisteltävät efektit (kaiku, väre, särö, oktaavi alas). Skaaloihin musiikkinimet ja *Rohkeammat skaalat*: blues-molli, blues-duuri, hirajōshi, duuri, molli, dorinen. Valinnat tallentuvat soittoon ja MP3:een, vanhat soitot soivat ennallaan.

- **0.6.7: Soft UI** (vaneri + pehmeä syvyys, *claude/simon-ulkoasu-soft-ui.md*)
  - Reuna 1,5 px #978369, omasävyiset varjot vain korteissa ja napeissa. Valittu = painunut + tumma reuna + väri + ✓. Kytkimet *Päällä / Pois*. Pehmeä alapalkki.
  - **Nyt yhteen ruutuun:** yläriville Simon, vesimittari, sää-pilleri ja ratas. *Tee vain tämä · 1 / 3*, iso painuva **Simo-nappi** (= Tehty!), *Sitten: …*, Ei nyt → / En pääse alkuun, Suunnitelma muuttui.
  - **Kolme laatikkoa:** Tein tänään, Ostettavat, Jonossa. Napautus avaa alaikkunan välilehtineen (Ostettavat: lista, lisäys, *Kaupassa →*, *Ostit ennen ›*).
  - **+ Ota pois päästä** avaa kirjoituskentän. Luonnos säilyy, vaikka kentän sulkee. Tyhjällä jonolla kenttä on heti auki.
  - **Sade:** *Pieni alku riittää*, Ei nyt → / Tänään riittää, laatikot yhtenä rivinä. **Myrsky:** sininen *Hengissä*-nappi, Join vettä / Söin jotain / Lepäsin, *Ota yksi ajatus talteen*.
  - **Vesimittari** (BETA-034): lasi täyttyy napautuksista. Tavoitetta ei näytetä, mittari vain kasvaa. Kumoa toimii.
  - **Asetukset ⚙️:** Tiedot (Turvakopio, Viimeksi poistetut), Simon sinulle (Nyt-näkymä: mitkä laatikot näkyvät, Lisäosat, Ulkoasu), Tiimi (Palaute tiimille), versio.
  - **Ulkoasu:** aloitusnäkymä *Yksi asia kerrallaan* (oletus) tai *Päivän virta*, varjojen syvyys Tasainen / Kevyt / Normaali / Syvä. Ohjauspaneeli ja teemat myöhemmin.
  - **Päivän virta** (#virta): tehdyt, nyt ja jono samassa listassa. **Eilen ja viikko** (#viikko): 7 päivää säineen ja pisteineen, päivän napautus näyttää asiat. Aiemmat siirtyivät tänne (yli viikon vanhat: *Vanhemmat*).
  - **Mikä muuttui?** Kolme korttia kerran päivityksen jälkeen, *Ohita*. Uusi käyttäjä näkee aloituksen, ei esittelyä.

- **Nyt**: *Mitä päässä pyörii?* → *Tee vain tämä* → Tehty! / Ei nyt / En pääse alkuun, sekä *Tein tänään*.
- **Kuormasää**: *Millainen sää tänään?* ☀️ ⛅ 🌧️ ⛈️. Valinta palautuu itsestään huomenna. Sade keventää, Myrsky näyttää vain *Hengissä ✓* ja yhden pienen asian. Sää ja pienet teot lasketaan *Tein tänään* -listaan.
- **Turvakopio** (ent. Turvapiste, BETA-016): rauhallinen kortti vain, kun edellisestä on viikko ja on tullut uutta. Ei sade- eikä myrskypäivinä, *Ei nyt* siirtää kolmella päivällä.
- **Palaute tiimille**: tyyppi, teksti ja fiilis puhelimen jakovalikon kautta. Ei palvelinta, ei kirjauksia eikä kuvia.
- **0.6.6: korjausversio**
  - Pieni alku ei kuittaa koko asiaa: *Tehty!* kysyy *Jatkan myöhemmin* (alku Tein tänään -listaan, asia jää jonoon) tai *Koko juttu valmis*.
  - Reseptin *Muokkaa tekstinä* tallentuu kirjoittaessa. *Peru muutokset* palauttaa.
  - Turvakopiokortti laskee myös soitot, sään ja pienet teot. *Viimeksi poistetut* näyttää myös tallennuspisteet ja syönnit.
  - Kaupassa näyttö pysyy päällä, vaikka kentässä on tekstiä sovellusta vaihdettaessa.
  - *maito* ja *maitoa* ovat sama ostos. Kaksi samaa laatikkotunnusta näytetään molemmat, ja tuonti huomauttaa niistä.
- **0.6.5: lisäosa Soittolauta** 🎶 (Lisäosat, oletuksena pois)
  - Oma sivu `soittolauta.html`: kielet, kalimba, rummut ja murina, Ärhäkkä–Pehmeä, *Toista äskeinen*, Omat soitot ja *Riittää*. Linkki Nyt-näkymän alalaidassa ja myrskykortissa (*Soita hetki*), ← palaa Simoniin.
  - Omat soitot selaimen `localStorage`ssa (`soitto-omat`, `soitto-asetus`), mukana Turvakopiossa (kenttä `soitto`, tuonti lisää puuttuvat).
  - *Lataa äänenä*: MP3 puhelimen jakovalikkoon tai lataukseksi. MP3-kooderi `vendor/lamejs` (lamejs 1.2.1, LGPL-3.0, muuttamattomana, ks. `vendor/lamejs/LICENSE`).
  - Toimii ilman verkkoa: `sw.js` (välimuisti `simon-v2`) tallentaa myös Soittolaudan ja MP3-kooderin. Ei ulkoisia fontteja eikä muita verkkohakuja.
- **0.6.4: ostoslista paremmaksi ja korjausversio**
  - *Liitä lista* (BETA-029): toisen puhelimen *Jaa lista* -teksti kopioidaan ja liitetään, ja jokaisesta rivistä tulee ostos. Omat säilyvät, mikään ei tuplaannu. Kertakopio, ei synkronointi. Monirivinen liitos lisäyskenttään avaa saman ikkunan.
  - *Muokkaa listaa* (`#kauppa/muokkaa`): järjestys raahaamalla kahvasta ≡ tai ↑ ↓, muokkaus ja poisto. Kauppatilassa napautus = koriin kuten ennen. Kumoa toimii.
  - Kokkaustilan *Muokkaa aineksia ja vaiheita* (BETA-032): samat rivit kuin Muokkaa listaa (≡, ↑ ↓, Muokkaa, Poista, lisäys alla). Muutokset tallentuvat heti, Kumoa toimii. *Muokkaa tekstinä* isoille muutoksille ja liittämiselle.
  - *Ostit ennen* (BETA-031): usein ostetut (vähintään kahtena päivänä) ja aiemmat kauppareissut päivittäin, *Lisää kaikki* tai yksittäin. *Poista ehdotuksia* piilottaa tuotteen.
  - Pilkku numerossa ("1,5 l maitoa") ei enää katkaise ostosta.
  - 💧 *Join lasin vettä* Nyt-näkymässä, Tein tänään näyttää päivän määrän yhtenä rivinä. Myrskypäivänä vesi myrskykortin sirusta.
  - Parannusraportin (22.12.) korjaukset: kesken oleva teksti säilyy, kun käy toisessa sovelluksessa · Turvakopiokortti laskee myös ruoat, ostokset, havainnot ja muokkaukset · myrskypäivänä *Ota yksi ajatus talteen* ja *Söin jotain* päivittää *Söit viimeksi* · sateella pieni alku kortilla ja listat pienennettyinä · *🗑️ Viimeksi poistetut* (7 pv, Palauta) · keskeneräisen työn poistoon varmistus.
  - Napin ja kentän reuna `--nappi-reuna` #8A7660 (4,3:1). Tyylien värit muuttujiin (`:root`).
- **0.6.3: ostoslista ja korjaukset**
  - *Ostoslista* (BETA-027): Nyt-näkymässä osio *🛒 Ostettavat* (Näkyy / Pienennetty / Piilossa), *+ Lisää* ja *Kaupassa →*. Ruoka-välilehdeltä linkki samaan listaan. *Mitä päässä pyörii?* -kentän rivit "Osta …" ja "🛒 …" menevät ostoslistalle. *Suunnitelma muuttui → Lisää ostettavaksi* ja kokkaustilan puuttuvat ainekset menevät listalle, ja rivillä näkyy, mistä ne tulivat. 0.6.2:n "🛒 Osta: …" -rivit siirtyvät listalle kerran päivityksen yhteydessä. Sama asia ei tule kahdesti.
  - *Kaupassa*: isot rivit, napautus = korissa, näyttö pysyy päällä. *Valmis* poistaa korissa olleet listalta (Tein tänään: *🛒 Ostettu: …*), ostamatta jääneet jäävät. Kumoa toimii. *Kopioi* ja *Jaa lista* tekstinä.
  - *Söin* (BETA-028): omien ruokien valinnoissa *🍽️ Söin*, ja *Söin jotain muuta* → *Söin aiemmin…*. Valinta *Nyt* tai *Aiemmin* (30 min / 1 h / 2 h sitten tai kellonaika). Kokkausaikaa ei kirjata.
  - *Kokkaus jatkuu* (BETA-021): vaihe, kerätyt ainekset ja aloitusaika tallessa puhelimessa 12 tuntia. Nyt-näkymässä ja Ruoassa *Jatka kokkausta: Ruoka, vaihe 3 / 6*. Kokkaustilassa *Aloita alusta* ja *Lopeta kokkaus*.
  - *Tekstikoko* (BETA-022): iPhonella perusfontti tulee järjestelmän tekstikoosta (`-apple-system-body`), muut koot ovat rem-yksiköitä. Muualla perus on 17 px kuten ennen.
  - *Laatikon poisto* (BETA-024): laatikko, jossa on tavaroita, kysyy ensin (*Poistetaanko B003? … ja sen 7 tavaraa*). Tyhjä poistuu heti. Kumoa toimii aina.
- **0.6.2: beta-palautteen korjaukset**
  - *Ei nyt* siirtää asian jonon perälle. Kun koko jono on ohitettu, Simon pysähtyy: *Pienin mahdollinen*, *Tauko 15 min* tai *Tänään riittää*. Ohituksia ei lasketa näkyviin (BETA-017).
  - *Suunnitelma muuttui*: kuittaus ilman epäonnistumista, jatkona *Lisää ostettavaksi*, *Tilalle jotain muuta* tai *Siirrä huomiselle* (BETA-013).
  - *Tein tänään*: jokainen rivi reagoi. › vie paikkaan, ⋯ avaa valinnat. *Tämä ensin* kertoo, mitä tapahtui (BETA-014).
  - *Tein tänään* ja *Odottaa vuoroaan*: Näkyy / Pienennetty / Piilossa, myös kohdassa *Nyt-näkymän osiot* (BETA-015).
  - 📋 Kopioi kaikkiin kirjoituskenttiin, ei hakuun (BETA-018). Hauissa × tyhjentää ja palaa (BETA-011).
  - *Jaa Stash*: vain laatikot, tavarat ja laatikkokuvat toiseen Simoniin. Tuonti tavallisella *Tuo*-toiminnolla (BETA-020).
  - *Kokkaustila* (Mitä syödään?): kerää ensin, vaiheet yksi kerrallaan, näyttö pysyy päällä, lopuksi liesi ja uuni pois. Puuttuvat ainekset Nyt-listalle ostettaviksi.
- **Korjaa paikallaan** (0.6.1): kirjauksen, Stash-tavaran, löytöpaikan ja ruoan nimen voi muokata. Napauta riviä → *Muokkaa*.
- **Aloitus**: uusi käyttäjä näkee kolme ruutua ja valitsee lisäosat. Vanhoilta käyttäjiltä aloitus ohitetaan.
- **Lisäosa: Keskeneräiset työt**: kuva (vain puhelimessa), selite, laji, vaihe, seuraava pieni askel, missä työ on, odottaa (kuivuu, katson uusin silmin, odottaa osia), hyllylle, valmis, tallennuspisteet ja aikajana (ennen / nyt). Lisäosan voi kytkeä pois kohdasta *Lisäosat*, jolloin työt pysyvät tallessa.
- **Lisäosa: Missä on?**
  - *Arkitavarat*: päivittäin katoavat (avaimet, lompakko, silmälasit…) saavat kodin ja kodin kuvan. *En löydä* käy paikat läpi yksi kerrallaan: minne laitoit sen, sen koti, mistä se on ennen löytynyt ja lopuksi yleiset piilopaikat. *Laitoin sen tänne* muistaa poikkeavan paikan. Kun tavara löytyy kolmannen kerran samasta paikasta, Simon ehdottaa sitä kodiksi (*kasa on ehdotus*).
  - *Stash*: laatikot (B001, B002…) kuvalla, paikalla ja hakusanoilla. Tavarat kirjataan laatikkoon. Kun laatikko siirtyy, sen tavarat kulkevat mukana.
  - Yksi haku kaikesta: arkitavarat, Stash ja keskeneräiset työt. Työkortti kertoo laatikkoviitteen (B001) nykyisen paikan. Löydöt ja Stash-työ näkyvät *Tein tänään* -listassa.
- **Lisäosa: Mitä syödään?**: ensin jaksaminen (0 / 5 / 15 min), sitten lämmin vai kylmä, sitten yksi ehdotus kerrallaan. Omat ruoat ja turvaruoat ⭐ ensin, *Söit viimeksi* hiljaisena tietona.
- **Turvakopion tiedosto** (muoto 4): *Tallenna* tekee zip-tiedoston (`simon.json` + `kuvat/`), mukana myös ruoat, sää ja 0.6.3:sta ostoslista (`ostos`, lisäkenttä, jonka vanhempi Simon ohittaa). *Tuo* hyväksyy zipin ja vanhat .json-kopiot. Tuonti lisää nykyisten joukkoon eikä kirjoita yli vanhemmalla.

## Rakenne

- `index.html`: koko sovellus yhdessä tiedostossa (tyylit, näkymät, logiikka).
- `sw.js`: toimii ilman verkkoa. Näyttää tallennetun kopion ja hakee uuden taustalla, joten päivitys näkyy toisella avauskerralla.
- Tiedot ovat selaimen IndexedDB:ssä:
  - `simon` → `loki`: Nyt-näkymän kirjaukset.
  - `simon-tyot` → `tyot`, `pisteet` (tallennuspisteet), `kuvat` (pikkukuva 640 px) ja `isot` (2048 px).
  - `simon-missa` → `tavarat`, `havainnot` (löytyi / laitoin), `laatikot`, `stash` (laatikoiden tavarat), `kuvat` ja `isot`.
  - `simon-ruoka` → `ruoat` (myös kokkaustilan `ainekset` ja `vaiheet`) ja `syonnit`.
  - `simon-ostos` → `ostokset` (0.6.3): `nimi`, `lahde`, `korissa`, `ostettu` (aika, kun Valmis kaupassa). 0.6.4: `jarjestys` (paikka listalla, puuttuessa `luotu`) ja `eiEhdota` (piilossa *Ostit ennen* -osiosta).
  - Kesken oleva kokkaus on `localStorage`ssa (`simon.kokkaus`, 12 h).
  - Kuormasää ja pienet asetukset ovat selaimen `localStorage`ssa (`simon.*`), myös osioiden näkyvyys (`simon.osio.*`), tauko ja *Ei nyt* -kierros.
  - Lokin rivin tila voi olla `odottaa`, `tehty` tai `muuttui` (0.6.2). `siirto` = päivä, jolloin siirretty asia palaa jonoon.
  - Jokaisella lisäosalla on oma kanta, joten ne eivät koske lokiin eivätkä toisiinsa.
- Jokaisella rivillä on UUID, `muokattu`-aikaleima ja poisto pelkkänä merkintänä, jotta synkronointi on myöhemmin helppo lisätä.

---

© 2026 Sirunen. Kaikki oikeudet pidätetään.
