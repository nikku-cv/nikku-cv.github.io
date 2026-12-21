# NIKKU Portfolio – Online stellen mit GitHub Pages

## 1. Repository anlegen
1. Auf github.com einloggen, oben rechts **+ → New repository**.
2. Als Namen genau **DEINBENUTZERNAME.github.io** eintragen (mit deinem echten Benutzernamen).
3. **Public** auswählen, keinen Haken bei „Add a README“. Auf **Create repository** klicken.

## 2. Dateien hochladen
1. Im neuen Repository auf **„uploading an existing file“** klicken.
2. Die ZIP entpacken und den **Inhalt** des Ordners hineinziehen, nicht den Ordner selbst:
   `index.html`, `en.js`, `favicon.svg`, `.nojekyll` und die Ordner `img`, `fonts` und `en`.
   (Ordner per Drag-and-drop funktionieren in Chrome und Edge.)
3. Unten auf **Commit changes** klicken.

## 3. Seite aktivieren
1. Im Repository **Settings → Pages**.
2. Bei **Source**: „Deploy from a branch“, Branch **main**, Ordner **/ (root)**, dann **Save**.
3. Nach 1–2 Minuten ist die Seite erreichbar unter **https://DEINBENUTZERNAME.github.io**.

## 4. Impressum und Datenschutz
- Impressum z. B. mit dem Generator von e-recht24 erstellen (Name, Anschrift, E-Mail).
- Datenschutzerklärung z. B. mit datenschutz-generator.de oder e-recht24 erstellen.
  Als Hoster **GitHub Pages (GitHub Inc., USA)** angeben, keine Cookies, kein Tracking, Kontakt per E-Mail.
- Die Texte in `index.html` bei den Abschnitten `v-impressum` und `v-datenschutz` einsetzen
  und die orangen Hinweiskästen (`class="warn"`) und Platzhalter (`class="ph-inline"`) entfernen.

## Später etwas ändern
- **Texte der Projekte:** in `index.html` unten im Abschnitt `const projectsDE=[…]`.
- **Englische Version:** alle englischen Texte stehen in `en.js`. Wer einen deutschen Text ändert, passt dort die Übersetzung an.
  Direktlink zur englischen Seite: `https://DEINBENUTZERNAME.github.io/en/`
- **Bilder:** neue Dateien in `img/` legen und den Dateinamen im Projekt eintragen.
- Geänderte Dateien wieder über **Add file → Upload files** hochladen, die Seite aktualisiert sich automatisch.
