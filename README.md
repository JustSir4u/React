feladat

Frontend alkalmazás (10+15 pont)

A feladatot JavaScript programozási nyelvben (vagy JavaScript-re forduló nyelvben) kell megvalósítani, egy frontend keretrendszer segítségével (pl. Vue.js, React, Angular). CSS keretrendszer (pl. Bootstrap, Tailwind), komponens ill. egyéb library használata megengedett.

A feladat teljeskörű elkészítéséhez szükség van az 1. feladatban elkészített backend API végpontokra. Amennyiben valamelyiket nem tudta elkészíteni, a frontend alkalmazásban ettől függetlenül hívja meg a végpont URL-jét, az alkalmazás azonban dolgozhat tovább teszt adatokkal.

oldal-újratöltéssel vagy böngésző navigációval. Az alkalmazás Egyoldalas Alkalmazás (Single Page Application) legyen, vagyis egyetlen funkció se járjon teljes

A feladat elkészítése során, ahol lehetséges, használjon szemantikus HTML tag-eket CSS class-ok és id-k helyett, valamint figyeljen a címsor-szintezés helyes használatára is!

a) Készítsen egy üres projektet a választott frontend keretrendszer segítségével. A projekt neve legyen restaurantfrontend!

b) Az alkalmazás betöltésekor kérdezze le az /api/menuItems végpont segítségével az ételek adatait. Az így lekért ételek alábbi adatait jelenítse meg:

Név

Ár

A kategóriát jelképező kép

Ha az étel hétvégi, azt halvány zöld háttérszínnel jelezze

A képeket a mellékelt kepek.zip tömörített fájlban találja, ezeket másolja egy olyan mappába, amely a frontend alkalmazás számára elérhető. A négy kép: leves.svg, előétel.svg, főétel.svg, desszert.svg. Az

adatok megjelenítésekor az alábbi szempontokat vegye figyelembe:

Az ételek nevei HTML címsorként szerepeljenek!

Reszponzivitás: desktop nézetben három, tablet nézetben kettő, mobil nézetben egy étel adata jelenjen meg soronként!

Az ételek adatai vizuálisan különüljenek el egymástól (pl. szegély vagy térköz segítségével)!

A képeknek adjon meg 300px maximális magasságot!

A megjelenítésre egy mintát talál a feladatsor végén.

c ) A táblázat alatt jelenítsen meg egy ételt létrehozó űrlapot, amely segítségével a szükséges 4 adat megadható, valamint egy „Új étel" feliratú gombot. A gombra kattintáskor:

Próbáljon meg létrehozni egy új ételt a megadott adatokkal, a POST /api/menuItems végpont használatával!

Amennyiben a backend alkalmazás validációs hibát jelez, ezeket jelenítse meg a felhasználónak az űrlap tetején! A hibaüzenetet formázza meg úgy, hogy a hibaüzenetből egyértelműen eldönthető legyen, hogy miért nem sikerült a rögzítés!

Sikeres létrehozás esetén töltse újra a táblázatot (hogy a legfrissebb adatokkal dolgozhasson), és az

űrlapot állítsa alaphelyzetbe.

A bemeneti mezők típusai legyenek az adott adattípusnak megfelelők!

d) Az ételek listáját egészítse ki „Rendelés" feliratú gombokkal, amely minden étel kártyájában/cellájában jelenjen meg! A gombra kattintva hívja meg az/api/menuItems/{itemId}/order végpontot. Siker esetén a gomb alatt jelenjen meg egy „Sikeres rendelés!" felirat, ellenkező esetben pedig írja ki a backend által visszaadott hibaüzenet (szintén a gomb alatt).

e) Egészítse ki az alkalmazást:

Egy fejléccel, amely tartalmazza:

Az alkalmazás megnevezését: Petrik Étterem (ez legyen HTML címsor)

Ez a megnevezés jelenjen meg a böngésző címsorában is!

o Egy vízszintes navigációs sávot, amely két linket tartalmazzon:

Új étel - görgessen le az „Étel felvétele" űrlaphoz

Petrik honlapa https://petrik.hu/ weboldalra mutasson

Egy lábléccel, amelyben szerepeljen az alkalmazás készítőjének (azaz az Ön) neve.
