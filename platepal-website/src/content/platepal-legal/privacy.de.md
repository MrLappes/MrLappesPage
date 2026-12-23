# Datenschutzerklärung – PlatePal

Version App 1.3 · Stand: 20. Dezember 2026

## 1. Verantwortlicher

Mike Busam (Entwicklername bei Google Play: MrLappes)
E-Mail: info@plate-pal.de

## 2. Überblick

PlatePal ist eine soziale App, mit der du Mahlzeiten („Plates“, in der App „Teller“) teilst, andere dazu einlädst, chattest, Freunde und Gruppen verwaltest und Gastgeber sowie Mahlzeiten bewertest. Für die Nutzung brauchst du ein Konto. PlatePal enthält keine Werbung und keine Analyse- oder Tracking-SDKs, und wir verkaufen keine Daten. Absturzberichte zur Fehlerbehebung senden wir nur, wenn du zustimmst (siehe unten).

Mit App 1.3 haben wir PlatePal auf Privatsphäre umgebaut. Die wichtigsten Grundsätze: Du entscheidest, wer dich sieht (offenes oder privates Profil, veganer Kreis). Deine genaue Adresse sehen nur Gäste, die du angenommen hast. Alles Sensible (Allergien, Ernährungsfilter, vegane Angabe, KI-Vorschläge) gibt es nur mit einer klaren, widerrufbaren Einwilligung. Und für jede Datenart gibt es eine Frist, nach der sie gelöscht wird (Abschnitt 7).

## 3. Welche Daten wir verarbeiten

Zu jeder Funktion nennen wir Zweck, Daten, Rechtsgrundlage, Empfänger und Speicherdauer. Die Rechtsgrundlagen sind in Abschnitt 5 zusammengefasst, alle Fristen in der Tabelle in Abschnitt 7.

### 3.1 Konto

- **Daten:** E-Mail-Adresse und Passwort (das Passwort wird nur von Firebase Authentication verarbeitet; wir sehen es nicht) oder die Kennung deines Google-Kontos bei der Anmeldung mit Google, Registrierungszeitpunkt, Zeitpunkt der letzten Anmeldung, ob die E-Mail-Adresse bestätigt ist. Deine E-Mail-Adresse wird in einem nur für dich lesbaren Bereich gespeichert. Bei der Registrierung bestätigst du per Kontrollkästchen, dass du die Nutzungsbedingungen und diese Datenschutzerklärung akzeptierst und mindestens 18 Jahre alt bist; gespeichert werden der Zeitpunkt der Zustimmung (`termsAcceptedAt`) und die Version der Bedingungen (`termsVersion`), als Nachweis und damit wir dich bei wesentlichen Änderungen erneut um Zustimmung bitten können. Die Altersbestätigung wird nicht gesondert gespeichert.
- **Zweck und Rechtsgrundlage:** Konto und Anmeldung bereitstellen (Art. 6 Abs. 1 lit. b DSGVO); Nachweis der Zustimmung zu den Bedingungen (lit. b und f).
- **Empfänger:** Google als Auftragsverarbeiter (Firebase). **Speicherdauer:** bis zur Löschung deines Kontos; nicht bestätigte und lange inaktive Konten räumen wir auf (Abschnitt 7).

### 3.2 Profil: Visitenkarte, Vollprofil und privates Profil

- **Daten:** Benutzername, Profilbild, Beschreibung, Essensvorlieben, optional ein Ort sowie Links zu Facebook, Instagram oder X/Twitter, deine Level- und Bewertungsdaten, Freunde, Gruppen und gesperrte Nutzer. Freunde, Sperrliste, deine Plate-Listen und Einstellungen sind nur für dich lesbar.
- **Zwei Ansichten:** Aus deinem Profil erzeugt der Server automatisch zwei Ansichten. Die **Visitenkarte** sehen alle, die dich überhaupt sehen dürfen: Anzeigename (standardmäßig dein erstes Wort des Benutzernamens, du kannst ihn ändern), Vertrauensstufe, Bewertungsübersicht, Monat des Beitritts, Zahl der gekochten und besuchten Plates, ein optionales veganes Blatt, ein eventueller KI-Foto-Hinweis (3.13) und – bei einem offenen Profil – Name und Foto. Das **Vollprofil** (Name, Foto, Beschreibung, Essensvorlieben, Stadt, Links, Deck-Einstellungen) sehen bei einem offenen Profil alle, die dich sehen dürfen, bei einem privaten Profil nur Freunde und Menschen, mit denen du gerade einen Teller teilst (bis 7 Tage nach dem Essen).
- **Privates Profil:** Fremde sehen dann nur die Visitenkarte, mit unscharfem Foto (ein 64×64-Pixel-Bild aus einer 12×12-Verkleinerung, nicht umkehrbar) oder ohne Foto. Wenn du dein Profil auf privat stellst, ersetzen wir dein Profilfoto durch eine neue Datei und löschen die alte, damit früher gesehene Links nicht mehr funktionieren. Bewertungen und Vertrauensstufe bleiben auf der Visitenkarte sichtbar: Wer sein Zuhause öffnet, braucht eine Entscheidungsgrundlage. Zusätzlich kannst du einstellen, ob du in der Suche auffindbar bist und ob dir nur Kontakte schreiben dürfen.
- **Sperren** verbergen Profil, Plates und Chat in beide Richtungen; die gesperrte Person erfährt es nicht. Entfernt haben wir: den Online-Status anderer, Freundeslisten auf fremden Profilen und „gemeinsame Freunde“.
- **Zweck und Rechtsgrundlage:** Profil und soziale Funktionen bereitstellen, Sichtbarkeit nach deinen Einstellungen steuern (Art. 6 Abs. 1 lit. b DSGVO). **Empfänger:** andere Mitglieder nur nach den Regeln oben und in Abschnitt 4; Google als Auftragsverarbeiter. **Speicherdauer:** bis zur Kontolöschung.

### 3.3 Vertrauensstufen

- **Zweck:** Gastgeber und Gäste sollen einschätzen können, ob ein Konto neu ist oder schon Erfahrung auf PlatePal hat, und neue Konten sollen nicht sofort überall Zugang bekommen (Schutz vor Fake-Konten und Belästigung).
- **Daten und Berechnung:** Der Server berechnet täglich und bei bestimmten Ereignissen (E-Mail bestätigt, Bewertung, Meldungsentscheidung) eine Stufe von 0 bis 3 aus diesen Signalen: E-Mail-Adresse bestätigt, Alter des Kontos, Zahl abgeschlossener gemeinsamer Plates und der verschiedenen Menschen dabei, durchschnittliche Bewertung als Gastgeber (ab drei Bewertungen), bestätigte Meldungen der letzten 180 bzw. 365 Tage, gesperrt oder nicht. Stufe 0 „Neu“: angemeldet. Stufe 1 „Bestätigt“: E-Mail bestätigt. Stufe 2 „Bekannt“: mindestens 14 Tage dabei und ein abgeschlossenes Plate. Stufe 3 „Vertraut“: mindestens 60 Tage dabei, drei abgeschlossene Plates mit drei verschiedenen Menschen und keine bestätigte Meldung im letzten Jahr. Ausweise, Telefonnummern oder Ähnliches verwenden wir nicht. Offene Meldungen senken die Stufe nie.
- **Wer sieht was:** Andere sehen deine Stufe als Etikett auf der Visitenkarte, nicht die einzelnen Signale. Die Stufe beschreibt Aktivität auf PlatePal; sie ist keine Prüfung der Person. Gastgeber können pro Plate einstellen, dass es nur Mitglieder ab einer bestimmten Stufe sehen; Freunde, eingeladene Gäste und Gruppenmitglieder sind davon ausgenommen.
- **Keine automatisierte Entscheidung mit rechtlicher Wirkung:** Die Stufe wird automatisch berechnet, hat aber keine rechtliche oder ähnlich erhebliche Wirkung (Art. 22 DSGVO): Sie sperrt kein Konto und löscht nichts. Sie kann nur dazu führen, dass ein Gastgeber, der eine Mindeststufe festgelegt hat, sein Plate dir nicht zeigt. Sperren, Rücknahmen und Löschungen entscheiden immer Menschen im Support-Team. Wenn du eine Stufe für falsch hältst, schreib uns im Support-Chat in der App (Einstellungen → Support-Chat) oder per E-Mail; ein Mensch sieht sich das an.
- **Rechtsgrundlage:** Art. 6 Abs. 1 lit. b und f DSGVO (sicherer, nutzbarer Dienst). **Speicherdauer:** täglich neu berechnet, mit dem Konto gelöscht.

### 3.4 Vegane Angabe und veganer Kreis

- **Was das ist:** „Ich lebe vegan“ ist eine eigene, bewusste Angabe in deinem Konto. Sie ist eine Selbstauskunft; PlatePal kann sie nicht überprüfen und sagt das auch überall so. Sie ist getrennt vom privaten Ernährungsfilter „Veganer Modus“ (3.5), der nie für Zugriffsentscheidungen verwendet wird, und vom öffentlichen veganen Blatt auf dem Profil (eigene Einwilligung).
- **Wofür:** Mit der Angabe kannst du den **veganen Kreis** einschalten („Nur vegan lebende Menschen und meine Freunde sehen mich“): Alle anderen finden dann weder dein Profil noch deine Plates und können dir nicht schreiben oder eine Freundschaftsanfrage schicken. Außerdem kannst du Mitglieder des Kreises sehen und Tische anfragen, die ein Gastgeber nur für vegan lebende Gäste freigegeben hat. Bestehende Chats, Gruppen und Gastgeber, bei denen du schon zugesagt hast, sehen dich weiterhin.
- **Ablauf:** Voraussetzung sind die Einwilligung `veganDeclaration` und eine bestätigte E-Mail-Adresse. Deinen eigenen Schutz schaltet die Angabe sofort ein; andere Mitglieder des Kreises siehst du nach einer Wartezeit von 72 Stunden. Du kannst die Angabe jederzeit zurücknehmen (wirkt sofort, schaltet auch Kreis und Blatt aus), aber höchstens zweimal innerhalb von 30 Tagen ändern. Hat jemand dich gemeldet („Gibt sich als vegan aus“), kann ein Mensch aus dem Team die Angabe zurücksetzen; das geschieht nie automatisch, und du kannst über „Feedback senden“ widersprechen.
- **Schneller freischalten (freiwillig):** Wenn du nicht 72 Stunden warten möchtest, kannst du im Support-Chat darum bitten; das Team kann dich sofort freischalten und protokolliert, wer es wann und warum getan hat. Zusätzlich kannst du dein Instagram-Konto bestätigen: Du gibst deinen Instagram-Namen an, wir erzeugen einen einmaligen Code (7 Tage gültig), den du in deine Instagram-Biografie schreibst; das Team prüft ihn und bestätigt. Gespeichert werden Instagram-Name, ein Hash des Codes, Status, Prüfer, Zeitpunkt der Entscheidung; den Code selbst sieht nur du. Nur das Team sieht den Instagram-Namen. Wir löschen ihn 30 Tage nach der Entscheidung, außer du erlaubst gesondert, ihn auf deinem Profil zu zeigen.
- **Rechtsgrundlage:** Deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Eine Ernährungsweise allein ist in der Regel keine besondere Kategorie nach Art. 9 DSGVO; weil die Angabe aber etwas über Überzeugungen verraten kann, behandeln wir sie vorsorglich so, als gälte Art. 9: nur mit ausdrücklicher Einwilligung (zusätzlich Art. 9 Abs. 2 lit. a), nie für Werbung oder Auswertungen, mit Zugriff nur für den Server und (für Freischaltung und Meldungen) das Support-Team, und beim Widerruf sofort entfernt. Für die Instagram-Bestätigung: Art. 6 Abs. 1 lit. a (du startest sie selbst). **Empfänger:** Support-Team (nur für Freischaltung und Instagram-Prüfung); Google als Auftragsverarbeiter. **Speicherdauer:** Angabe bis Rücknahme oder Kontolöschung; Instagram-Daten 30 Tage nach der Entscheidung.

### 3.5 Allergien und Ernährungsfilter (Gesundheitsdaten)

- **Allergien:** Allergien, die du einträgst, sind Gesundheitsdaten im Sinne von Art. 9 DSGVO. Wir speichern sie nur mit deiner ausdrücklichen Einwilligung (Art. 9 Abs. 2 lit. a DSGVO), in deinem privaten Bereich, den nur du lesen kannst. Anders als in früheren Versionen sind Allergien **nicht mehr in deinem Profil für andere sichtbar**. Ein Gastgeber sieht sie nur, wenn du sie bei einer Platzanfrage ausdrücklich teilst (3.7). Du kannst die Einwilligung jederzeit widerrufen; dann werden die Allergien sofort gelöscht, auch in offenen Anfragen.
- **Ernährungseinstellungen:** Ausschlüsse (z. B. Fleisch, Milchprodukte), Allergene für den Filter, „Halal-freundlich“ und der vegane Modus bleiben standardmäßig nur auf deinem Gerät. Nur mit deiner Einwilligung (Art. 9 Abs. 2 lit. a DSGVO) speichern wir sie in deinem privaten Bereich, damit sie auf allen Geräten gelten; beim Widerruf löschen wir sie dort, die lokale Kopie bleibt. Die Filterung der Plates im Feed findet auf deinem Gerät statt; die Einstellungen werden nicht an Gastgeber oder andere Nutzer weitergegeben und nicht für Zugriffsentscheidungen verwendet. Nur wenn du das **vegane Blatt** auf deinem Profil ausdrücklich erlaubst und die vegane Angabe (3.4) gemacht hast, erscheint ein öffentliches Blatt auf deiner Visitenkarte (Einwilligung, standardmäßig aus).
- **Änderungen am Einwilligungstext:** Ändert sich der Text einer Einwilligung wesentlich, fragen wir erneut. Bis du bestätigst, nutzen wir die Daten nicht weiter; bereits gespeicherte Daten löschen wir 30 Tage nach der Anzeige, wenn du nicht bestätigt hast.
- **Empfänger:** nur du (und Google als Auftragsverarbeiter). Das Support-Team liest diese Daten nie.

### 3.6 Sammelkarten (Deck)

- **Daten:** Jedes von dir angebotene Plate wird nach dem Essen zu einer Karte. Die Glasur (Seltenheitsstufe) wird auf den Geräten aus den Plate-Daten berechnet (Gäste, Bewertungen, Durchschnitt, wiederkehrende Gäste, Termin) und nicht gesondert gespeichert. Sticker, die du auf eine Karte klebst, werden mit dem Plate gespeichert.
- **Was andere sehen:** Anderen zeigt das Deck nur abgeschlossene Karten mit Foto, Titel, Monat und Jahr, Glasur, Gästeanzahl und höchstens der Stadt – ohne Adresse, ohne genaue Uhrzeit und ohne Gästeliste. Das Deck anderer Mitglieder holt die App über den Server, der Sichtbarkeit, Sperren, privates Profil und Gruppen prüft. Unter **Einstellungen → Deck** kannst du das Deck ausblenden oder einzelne Karten verstecken; bei einem privaten Profil sehen nur Freunde das Deck.
- **Karte anonymisieren:** Pro Karte oder für alle vergangenen Karten auf einmal kannst du entfernen: das Foto (die Datei wird gelöscht), Beschreibung, Zutaten, Allergenangaben und den genauen Kartenpunkt. Das Datum wird auf den Monat gekürzt (1. des Monats, 12:00 Uhr). Das ist endgültig. Es bleiben Titel, öffentlicher Bereich (Stadt), Glasur, Sticker, Gästezahl und Bewertungsdaten; statt des Fotos zeigt die Karte einen gezeichneten Teller.
- **Rechtsgrundlage:** Art. 6 Abs. 1 lit. b DSGVO. **Speicherdauer:** bis du das Plate oder dein Konto löschst; anonymisieren kannst du jederzeit.

### 3.7 Platzanfragen, Allergien für den Gastgeber und Zusage

- **Ablauf:** Wer ein Plate anfragt, sieht vorher eine Vorschau, was der Gastgeber von ihm sieht. Der Gastgeber bekommt die Anfrage mit deiner Visitenkarte (Anzeigename, unscharfes Foto oder Initiale bei privatem Profil, Vertrauensstufe, Bewertung, „dabei seit“, ggf. veganes Blatt und KI-Foto-Hinweis) und deiner optionalen Nachricht (bis 300 Zeichen). Dein volles Profil sieht er nur, wenn du das bei der Anfrage ausdrücklich erlaubst (oder er „nur Anfragen mit sichtbarem Profil“ eingestellt hat und du dich dafür entscheidest). Pro Person gibt es höchstens 10 offene Anfragen und 3 pro Plate (Missbrauchsschutz).
- **Allergien teilen (Einwilligung pro Anfrage):** Nur wenn du „Meine Allergien für diesen Teller teilen“ ausdrücklich ankreuzt (Art. 9 Abs. 2 lit. a DSGVO), geht die gezeigte Liste an diesen einen Gastgeber, und nur an ihn. Wir löschen sie 24 Stunden nach dem Essen und sofort, wenn die Anfrage abgelehnt oder zurückgezogen wird, abläuft oder du „Allergien nicht mehr teilen“ wählst.
- **Nach der Zusage** sehen Gastgeber und Gast gegenseitig das volle Profil und können sich schreiben; die Adresse siehst du (3.8). Sieben Tage nach dem Essen sind beide wieder auf die Visitenkarte zurückgesetzt, sofern ihr nicht befreundet seid. Bei einer Absage erscheint nur der neutrale Hinweis „Deine Anfrage wurde nicht angenommen“, ohne Begründung.
- **Speicherdauer:** Anfragen laufen zum Essen oder nach 14 Tagen ab und werden 30 Tage nach dem Essen gelöscht (Abschnitt 7). **Rechtsgrundlage:** Art. 6 Abs. 1 lit. b DSGVO; für Allergien Art. 9 Abs. 2 lit. a.

### 3.8 Plates, Adresse und Ort

- **Plates:** Titel, Beschreibung, Zutaten, Allergene, Bild, Zeitpunkt, Teilnehmerzahl, Einladungen, Teilnehmer, Favoriten und Bewertungen (inklusive optionalem Kommentar; bei neuen Bewertungen speichern wir den Namen der bewertenden Person nicht mehr mit, der Gastgeber sieht sie über ihre Visitenkarte). Wer wen sehen und anfragen darf, bestimmen deine Einstellungen pro Plate: Sichtbarkeit für Gruppen, Mindest-Vertrauensstufe, Tisch für vegan lebende Gäste, „nur Anfragen mit sichtbarem Profil“.
- **Genaue Adresse:** Die genaue Adresse und dein Hinweis für Gäste (Klingel, Stockwerk) liegen in einem eigenen geschützten Bereich des Plates. Lesen können sie nur du als Gastgeber und die Gäste, die du angenommen hast. Eingeladene und Anfragende sehen sie nicht. Verlässt ein Gast das Plate oder wird er entfernt, verliert er den Zugriff sofort. Wir löschen Adresse und Hinweis **48 Stunden nach dem Essen**.
- **Öffentlich sichtbar:** Allen, die das Plate sehen dürfen, zeigen wir nur den Bereich (Stadt, optional Stadtteil) und einen ungefähren Punkt für Karte und Entfernungsfilter. Der Punkt wird auf deinem Gerät auf ein Raster gerundet, dessen Größe du selbst wählst (etwa 1, 5, 10 oder 20 km); bei 10 und 20 km zeigen wir, wenn bekannt, die Region statt des Ortes; der Server verschiebt ihn dann um einen kleinen, scheinbar zufälligen Betrag innerhalb dieser Rasterzelle. Der Versatz hängt nur von dir und der Rasterzelle ab, nicht von der Position darin; so verrät auch eine Serie von Plates aus derselben Küche nicht mehr als die Zelle. Genaue Koordinaten speichern wir nirgends. Die Karte zeigt einen Kreis statt einer Stecknadel; Entfernungen erscheinen als „ca. 3 km“ oder „in deiner Nähe“.
- **Ortsbestimmung:** Du kannst „Aktuellen Standort verwenden“ antippen (nur mit Berechtigung des Betriebssystems) oder einen Ort eintippen. Ab Version 1.4 fragt die App dafür nur deinen ungefähren Standort ab und füllt daraus nur Stadt und Stadtteil aus; Straße und Hausnummer trägst du selbst ein. In beiden Fällen erledigt die Umwandlung zwischen Adresse und Position der Geocoding-Dienst deines Betriebssystems über das Paket „geocoding“ (Android: Geocoder des Systems, in der Regel über Google-Dienste; iOS: Apple). Wenn das fehlschlägt, hat das Plate keinen Kartenpunkt, ist aber über die Stadt auffindbar. Für „In Karten öffnen“ öffnet die App deine Karten-App mit dem Adresstext. Plates aus früheren App-Versionen haben wir bei der Umstellung entsprechend bereinigt: Genaue Adressen stehen dort nicht mehr im öffentlichen Teil.
- **Dein Standort im Feed:** Für Entfernungsfilter, Entfernungsangaben und Karte verwendet die App deinen Gerätestandort nur, wenn du die Berechtigung erteilst, und nur auf deinem Gerät. Er wird weder an uns übertragen noch gespeichert.
- **Fotos:** Bilder, die du mit der Kamera aufnimmst oder aus der Galerie auswählst, werden verkleinert und hochgeladen; dabei werden Metadaten wie der Aufnahmeort (GPS) nicht mitgeschickt. Profilfotos kodieren wir auf dem Server zusätzlich neu und entfernen dabei Metadaten (EXIF, einschließlich GPS).
- **Rechtsgrundlage:** Art. 6 Abs. 1 lit. b DSGVO; Standort und Kamera nur mit deiner Berechtigung (lit. a). **Empfänger:** Gäste und Gastgeber wie beschrieben; Google als Auftragsverarbeiter; Geocoding-Dienst deines Betriebssystems. **Speicherdauer:** Adresse 48 Stunden nach dem Essen, Plate bis du es löschst (Abschnitt 7).

### 3.9 Freundschaften, Gruppen

- **Freundschaftsanfragen:** wer wem wann eine Anfrage geschickt hat, bis sie angenommen, abgelehnt oder zurückgezogen wird; unbeantwortete Anfragen und Gruppeneinladungen löschen wir nach 90 Tagen. Beide Beteiligten sehen die Anfrage. Freundschaften sind gegenseitig: Erst nach der Annahme steht ihr beide in der Freundesliste des anderen. Damit niemand durch wiederholte Anfragen mit Benachrichtigungen überhäuft wird, speichern wir pro Nutzerpaar, wann zuletzt eine Benachrichtigung zu einer Anfrage verschickt wurde; dieser Eintrag wird nach etwa 30 Tagen automatisch gelöscht.
- **Gruppen:** Name, Beschreibung, Bild, Ort, Einstellungen, Mitglieder, Admins und Einladungen. Mitglieder erscheinen in Gruppenlisten über ihre Visitenkarte; wer dich nicht sehen darf, sieht „PlatePal-Mitglied“.
- **Rechtsgrundlage:** Art. 6 Abs. 1 lit. b DSGVO (Benachrichtigungs-Sperre: lit. f).

### 3.10 Chats und Support-Chat

- **Daten:** Nachrichten, geteilte Plates, Einladungen und Platzanfragen (als Karten, die nur Kennungen enthalten; die Texte kommen aus dem Plate), Beitrittsanfragen, Lesebestätigungen, ob du gerade online bist und welcher Chat geöffnet ist (damit du dort keine doppelten Benachrichtigungen bekommst; für andere Nutzer ist dein Online-Status nicht mehr sichtbar). Chats werden in der Firebase Realtime Database auf Servern von Google gespeichert (Region europe-west1). Google verschlüsselt sie bei der Übertragung und im Ruhezustand, sie sind aber **nicht Ende-zu-Ende-verschlüsselt**: Technisch können Google als Auftragsverarbeiter und der Entwickler im Rahmen der Administration auf die Daten zugreifen. Lesen können eine Unterhaltung laut Datenbankregeln nur die beiden Teilnehmer; das Support-Team liest nur gemeldete Nachrichten (3.12) und den Support-Chat.
- **Wer dir schreiben darf:** Standardmäßig alle Mitglieder, die dich sehen dürfen. Du kannst auf „Nur Kontakte“ umstellen (Freunde und Menschen, mit denen du einen Teller teilst). Im veganen Kreis dürfen dir nur Kreis-Mitglieder und Kontakte schreiben.
- **Nachrichten-Timer:** Jeder Einzelchat hat einen Timer: Nachrichten werden nach 12 Monaten (Voreinstellung und Höchstwert) automatisch gelöscht. Beide Teilnehmer können ihn auf 90 Tage, 30 Tage, 7 Tage oder 24 Stunden verkürzen; eine Änderung erscheint als Hinweis im Chat und gilt auch für früher gesendete Nachrichten.
- **Support-Chat:** In der App kannst du mit dem PlatePal-Team schreiben (z. B. für die schnellere Freischaltung des veganen Kreises, bei Fragen oder Problemen). Der Support-Chat funktioniert wie ein Einzelchat, ist aber nicht per Timer verkürzbar: Nachrichten werden nach 12 Monaten gelöscht. Schick dort bitte keine Passwörter.
- **Rechtsgrundlage:** Art. 6 Abs. 1 lit. b DSGVO; Support-Chat zusätzlich lit. f. **Speicherdauer:** siehe Timer; die Unterhaltung verschwindet vollständig, sobald einer der Teilnehmer sein Konto löscht.

### 3.11 Benachrichtigungen (Push)

- **Zweck und Daten:** Für Nachrichten, Anfragen und Erinnerungen speichern wir ein Push-Token von Firebase Cloud Messaging in deinem privaten Bereich. Das passiert erst nach deiner Einwilligung („Benachrichtigungen“), bevor die Systemabfrage erscheint. Ohne Einwilligung gibt es keine Push-Nachrichten, nur Hinweise in der App. Erinnerungen an Plates werden lokal auf deinem Gerät geplant.
- **Neutrale Texte:** Push-Nachrichten enthalten keine Nachrichtentexte, Namen, Plate-Titel oder Allergien. Der Server schickt nur eine feste Textkennung („Neue Nachricht“, „Neue Platzanfrage“, „Du bist dabei“, „Deine Anfrage wurde nicht angenommen“), die dein Gerät in deiner Sprache anzeigt.
- **Rechtsgrundlage:** Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG; jederzeit widerrufbar. **Empfänger:** Google (Firebase Cloud Messaging) und der Push-Dienst deines Betriebssystems. **Speicherdauer:** bis zur Abmeldung, zum Widerruf oder 90 Tage ohne Erneuerung.

### 3.12 Support-Team, Meldungen und Sperren

- **Meldungen und Sperren:** Meldungen über Nutzer, Plates, Gruppen, Chatnachrichten und KI-Vorschläge (Grund, Details, Zeitpunkt, deine Nutzerkennung und die Kennung des Gemeldeten) sowie die Liste der von dir gesperrten Nutzer. Meldest du eine Chatnachricht, enthält die Meldung ein Zitat der Nachricht und einen Verweis auf den Chat und die Nachricht, damit das Team die tatsächlich gespeicherte Nachricht prüfen kann. Gründe sind u. a. „Gibt sich als vegan aus“ und „Profil wirkt unecht“. Offene Meldungen ändern weder Vertrauensstufe noch Zugang; entschieden wird von einem Menschen.
- **Support-Team und Rollen:** Das Team arbeitet in einem getrennten Verwaltungsbereich mit eigener Anmeldung und den Rollen „support“ und „admin“. Es bearbeitet Meldungen, Foto-Prüfanfragen, vegane Angaben und Instagram-Bestätigungen, den Support-Chat und sieht den Status der Löschläufe. Das Team liest **nie** deine Allergien, Adressen, Einwilligungen oder Chats, ausgenommen gemeldete Nachrichten und den Support-Chat.
- **Protokoll:** Jede Aktion des Teams läuft über eine Funktion, die Akteur, Aktion, Ziel, Begründung und Zeitpunkt in ein Protokoll schreibt, um Missbrauch auszuschließen und Nachvollziehbarkeit zu sichern. Das Protokoll wird 3 Jahre aufbewahrt.
- **Rechtsgrundlage:** Art. 6 Abs. 1 lit. f DSGVO (sichere Community, Nachweispflicht nach Art. 5 Abs. 2); die Fristen stehen in Abschnitt 7. **Empfänger:** nur das Team (und Google als Auftragsverarbeiter).

### 3.13 KI-Foto-Hinweis

- **Zweck:** Gastgeber und Gäste sollen auf Profile aufmerksam werden, deren Foto möglicherweise KI-generiert ist (Schutz vor Fake-Profilen).
- **Wie:** Derzeit prüfen wir nur Metadaten des Bildes: Die App liest vor dem Verkleinern, ob die Datei Herkunftsangaben enthält, die auf ein KI-Werkzeug hinweisen (z. B. C2PA/IPTC-Kennzeichnung oder Generator-Angaben in den Metadaten), und meldet nur dieses Ergebnis („KI-gekennzeichnet“, „Kamera“, „keine Angabe“) beim Hochladen mit. Zusätzlich liest unser Server dieselben Metadaten (nur Herkunftsangaben, keine Bildinhalte). Eine inhaltliche Bildanalyse durch ein Modell findet derzeit nicht statt; sollten wir eine einführen, aktualisieren wir diese Erklärung zuvor. Die Prüfung läuft ausschließlich in unseren eigenen Funktionen in der EU-Region europe-west1, ohne Drittanbieter. Plate-Fotos prüfen wir nicht.
- **Ergebnis:** „möglicherweise KI-generiert“, „eher nicht“ oder „unbekannt“. Andere sehen bei „möglicherweise“ einen neutralen Hinweis mit dem Satz, dass die Einschätzung falsch sein kann. Du siehst auf deinem eigenen Profil einen Hinweis. Mitglieder können einstellen, solche Profile in Suche und Freundschaftsanfragen auszublenden; Platzanfragen bekommt ein Gastgeber immer, mit Hinweis.
- **Nie automatisch:** Der Hinweis sperrt kein Konto, ändert keine Vertrauensstufe, blockiert keinen Upload und verbirgt dich nie vor Gastgebern. Es gibt daher keine automatisierte Entscheidung mit rechtlicher oder ähnlich erheblicher Wirkung (Art. 22 DSGVO). Hältst du den Hinweis für falsch, wähle auf deinem Profil „Prüfung anfragen“ (Widerspruch): Ein Mensch aus dem Team sieht sich das Foto an und kann den Hinweis entfernen oder bestätigen.
- **Rechtsgrundlage:** Art. 6 Abs. 1 lit. f DSGVO (Betrugs- und Missbrauchsschutz). **Speicherdauer:** solange das Foto dein Profilfoto ist; Prüfanfragen 90 Tage nach der Entscheidung.

### 3.14 KI-Vorschläge (optional, eigener Server)

- **Zweck und Daten:** Wenn du „Alles automatisch ausfüllen“ oder „Allergene abrufen“ antippst, senden wir den Titel und die Beschreibung bzw. die Zutatenliste deines Gerichts und die App-Sprache an unser eigenes KI-Modell. Name, E-Mail-Adresse und Nutzerkennung gehen nicht an das Modell.
- **Wo:** Das Modell (Gemma 4 E4B, ein frei verfügbares Modell, das wir selbst betreiben) läuft auf unserem eigenen Rechner in Deutschland. Die Anfrage geht verschlüsselt von unseren Firebase-Funktionen (Region europe-west1) über unseren Server bei Hostinger in Frankfurt am Main (Auftragsverarbeiter) dorthin. Kein KI-Anbieter erhält deine Texte; auch Google, von dem das Modell stammt, erhält nichts.
- **Speicherung:** Wir speichern die Texte und die Antworten nicht und nutzen sie nicht zum Training. Unser KI-Server protokolliert nur Zeitpunkt, Status und Dauer einer Anfrage, keine Inhalte.
- **Einwilligung:** Vor dem ersten Einsatz zeigt die App eine Einwilligung (Version 2). Einwilligungen, die bis zum 21. Dezember 2026 für DeepSeek erteilt wurden, gelten nicht mehr; die App fragt neu. Ohne Einwilligung sind die Knöpfe gesperrt, alles andere funktioniert unverändert. Du kannst jederzeit widerrufen.
- **Schutzfilter:** Bevor etwas gesendet wird, prüft unser Server die Eingabe: Sie darf nicht zu lang sein und keine E-Mail-Adressen, Telefonnummern, Links, IBAN, @-Namen, Zugangsdaten oder Anweisungen an die KI enthalten. Solche Eingaben senden wir nicht. Die Antwort muss ein striktes Format einhalten, sonst zeigen wir sie nicht an. Vorschläge sind als „KI-Vorschlag – bitte prüfen“ gekennzeichnet und bleiben von dir änderbar.
- **Missbrauchsschutz:** Wir zählen pro Nutzer und Tag die KI-Anfragen (Nutzerkennung, Datum, Anzahl, Zahl abgelehnter Eingaben); nach 5 Beanstandungen an einem Tag sind KI-Vorschläge bis zum nächsten Tag pausiert. Die Zähler werden nach 30 Tagen gelöscht.
- **Rechtsgrundlage:** deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO); die Zähler Art. 6 Abs. 1 lit. f DSGVO.
- **Bis zum 21. Dezember 2026** wurden die Texte mit deiner ausdrücklichen Einwilligung (Art. 49 Abs. 1 lit. a DSGVO) an DeepSeek (Hangzhou DeepSeek Artificial Intelligence Co., Ltd., Volksrepublik China) gesendet. Auf die Speicherung dort haben wir keinen Einfluss; bereits gesendete Texte können wir nicht zurückholen.

### 3.15 Einwilligungen verwalten

- Unter **Einstellungen → Privatsphäre → Einwilligungen** siehst du alle deine Einwilligungen mit Datum, kannst jede widerrufen (so einfach wie erteilen) und den Verlauf ansehen. Nichts ist vorab angekreuzt, es gibt kein „Alle akzeptieren“, und ein „Nicht jetzt“ kostet dich keine Kernfunktion.
- **Einwilligungen:** Allergien speichern, Allergien pro Platzanfrage teilen, Ernährungsfilter im Konto speichern, vegane Angabe, veganes Blatt, Instagram-Name auf dem Profil zeigen, KI-Vorschläge, Benachrichtigungen, Absturzberichte, Gerätestandort fürs Plate. **Einstellungen auf Vertragsbasis** (Art. 6 Abs. 1 lit. b), die du an gleicher Stelle findest: offenes oder privates Profil, Deck sichtbar, in der Suche auffindbar, wer schreiben darf, Foto vor der Zusage.
- **Nachweis:** Für jede Erteilung oder jeden Widerruf speichern wir Zweck, Textversion, Entscheidung, Zeitpunkt und gegebenenfalls Sprache, App-Version, Bildschirm und Bezug (z. B. Plate-Kennung). Das Protokoll kann nicht nachträglich geändert werden und dient als Nachweis nach Art. 7 Abs. 1 DSGVO. Einwilligungen für Absturzberichte und Gerätestandort gelten nur für dein Gerät und werden nicht hochgeladen.
- **Nach Kontolöschung** bleibt aus dem Protokoll nur ein Minimalverlauf (Zweck, Version, ja/nein, Zeit) unter einer gehashten Kennung, 3 Jahre ab Ende des Löschjahres (Art. 7 Abs. 1, Art. 17 Abs. 3 lit. e DSGVO; Verjährung §§ 195, 199 BGB).

### 3.16 Absturzberichte, Feedback, technische Daten

- **Absturzberichte (optional, standardmäßig aus):** Wenn die App abstürzt und du zugestimmt hast, sendet Firebase Crashlytics (Google) einen Bericht über den Zustand von Gerät und App zum Zeitpunkt des Absturzes: Fehlermeldung und Stacktrace, App-Version, Gerätemodell, Betriebssystemversion, freier Speicher, Zeitpunkt und eine zufällige (pseudonyme) Installationskennung von Crashlytics. Die Berichte sind nicht mit deinem Konto verknüpft; wir übermitteln weder Nutzerkennung noch Name oder E-Mail-Adresse. Ohne deine Zustimmung wird nichts gesendet: Nach der ersten Anmeldung fragt die App einmal nach. Du kannst deine Entscheidung jederzeit unter **Menü → Einstellungen → Absturzberichte senden** ändern; wenn du den Schalter ausschaltest, werden keine weiteren Berichte gesendet. Google verarbeitet die Berichte in unserem Auftrag (siehe Abschnitt 6). Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG. Speicherdauer: 90 Tage (von Google festgelegt).
- **Feedback (freiwillig):** Wenn du unter **Einstellungen → Feedback senden** eine Nachricht schickst, speichern wir Kategorie, Nachricht, Zeitpunkt, App-Version, Plattform, App-Sprache, auf Wunsch die Betriebssystemversion sowie deine Nutzerkennung, damit wir bei Rückfragen auf dich zukommen können. Der Text bleibt zur Verbesserung der App erhalten; **12 Monate nach dem Senden oder wenn du dein Konto löschst, entfernen wir den Bezug zu dir** (Nutzerkennung, E-Mail-Adresse, Geräte- und Build-Angaben, Kontaktdaten im Freitext), sodass der Rest niemanden mehr identifiziert. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO. Bitte schreib keine persönlichen Daten in den Text.
- **Technische Protokolle:** Unsere Server protokollieren Kennungen, Zähler und Fehlercodes, aber keine Nachrichtentexte, Adressen oder E-Mail-Adressen. Aufbewahrung 30 Tage (Art. 6 Abs. 1 lit. f DSGVO). Datenbank-Sicherungen erstellen wir derzeit nicht.

## 4. Wer deine Daten sieht

- **Visitenkarte:** alle angemeldeten Mitglieder, die dich sehen dürfen. Das sind alle außer Gesperrten und, wenn du den veganen Kreis nutzt, außer Mitgliedern außerhalb des Kreises.
- **Vollprofil und Deck:** bei offenem Profil dieselben Mitglieder; bei privatem Profil Freunde und Menschen, mit denen du gerade einen Teller teilst (bis 7 Tage danach), sowie Gastgeber, denen du dein Profil bei einer Anfrage zeigst.
- **Plates:** Mitglieder im Rahmen deiner Einstellungen pro Plate (öffentlich, bestimmte Gruppen, Mindest-Vertrauensstufe, Tisch für vegan lebende Gäste). Plates, die nur für bestimmte Gruppen freigegeben sind, sehen nur deren Mitglieder. Plates, die jemand nicht sehen darf, sind für ihn nicht von nicht vorhandenen zu unterscheiden.
- **Genaue Adresse:** nur du als Gastgeber und die von dir angenommenen Gäste, bis 48 Stunden nach dem Essen.
- **Allergien:** nur du. Ein Gastgeber sieht sie nur, wenn du sie bei einer Platzanfrage teilst, bis 24 Stunden nach dem Essen.
- **Ernährungseinstellungen, vegane Angabe, E-Mail-Adresse, Push-Token, Einwilligungen:** nur du (der Server nutzt die vegane Angabe, um den Kreis durchzusetzen).
- **Chats:** nur die beiden Gesprächspartner.
- **Feedback, Meldungen, Foto-Prüfanfragen, Support-Chat, vegane Fast-Track-Anfragen, Instagram-Bestätigungen:** der Entwickler und das von ihm benannte Support-Team (Rollen „support“ und „admin“); bei einer gemeldeten Chatnachricht die gespeicherte Nachricht selbst, aber keine anderen Nachrichten des Chats. Absturzberichte sieht nur der Entwickler.
- **Google** als Auftragsverarbeiter, soweit Daten auf seinen Servern liegen (Abschnitt 6).

## 5. Zwecke und Rechtsgrundlagen

- Bereitstellung der App und ihrer Funktionen, einschließlich Profil, Visitenkarte, Platzanfragen, Adresse für angenommene Gäste, Deck und Chats (Art. 6 Abs. 1 lit. b DSGVO).
- Vertrauensstufen, Sicherheit, Missbrauchsbekämpfung, Bearbeitung von Meldungen, KI-Foto-Hinweis, Begrenzung der KI-Nutzung, Protokoll der Team-Aktionen, technische Protokolle (Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse ist eine sichere Community und ein fair nutzbarer Dienst; Widerspruch nach Art. 21 DSGVO, beim KI-Foto-Hinweis über „Prüfung anfragen“).
- Bearbeitung deines Feedbacks und Support-Anfragen (Art. 6 Abs. 1 lit. b und f DSGVO; unser berechtigtes Interesse ist eine App, die wir anhand deiner Rückmeldungen verbessern).
- Allergien und Ernährungsfilter im Konto, Teilen von Allergien mit einem Gastgeber, vegane Angabe: nur mit deiner ausdrücklichen Einwilligung (Art. 9 Abs. 2 lit. a und Art. 6 Abs. 1 lit. a DSGVO; bei der veganen Angabe vorsorglich so behandelt, siehe 3.4). Widerruf jederzeit, mit sofortiger Löschung der gespeicherten Daten.
- Veganes Blatt, Instagram-Name auf dem Profil und Instagram-Bestätigung (Art. 6 Abs. 1 lit. a DSGVO).
- KI-Vorschläge: Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), Version 2 für unser eigenes Modell; bis 21. Dezember 2026 auch für die Übermittlung an DeepSeek nach China (Art. 49 Abs. 1 lit. a DSGVO).
- Push-Benachrichtigungen und Absturzberichte nur mit deiner Einwilligung (Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG). Du kannst sie jederzeit in den Einstellungen widerrufen.
- Standort, Kamera und Fotos nur nach deiner Einwilligung über die Berechtigungen des Betriebssystems (Art. 6 Abs. 1 lit. a DSGVO). Du kannst sie jederzeit in den Systemeinstellungen widerrufen.
- Speicherung deiner Zustimmung zu den Nutzungsbedingungen und Nachweis deiner Einwilligungen, auch nach Kontolöschung für begrenzte Zeit (Art. 6 Abs. 1 lit. b und f, Art. 7 Abs. 1, Art. 17 Abs. 3 lit. e DSGVO).
- Löschung nicht mehr nötiger Daten und Aufräumen nicht bestätigter oder lange inaktiver Konten (Art. 5 Abs. 1 lit. e, Art. 17 Abs. 1 DSGVO).

## 6. Dienstleister und Übermittlungen

- **Google Firebase** (Google Ireland Ltd. / Google LLC): Authentication, Cloud Firestore, Realtime Database, Cloud Storage, Cloud Functions, Cloud Messaging und Crashlytics. Datenbanken, Dateien und Funktionen liegen in der Region europe-west1 (Belgien), auch die Funktionen für Vertrauensstufen, Anfragen, Löschläufe und die Foto-Prüfung. Authentifizierung, Push-Benachrichtigungen und Absturzberichte können weltweit verarbeitet werden; Google stützt Übermittlungen in die USA auf das EU-US Data Privacy Framework und Standardvertragsklauseln. Google handelt dabei als unser Auftragsverarbeiter (auch für Crashlytics).
- **DeepSeek** (Hangzhou DeepSeek Artificial Intelligence Co., Ltd., Volksrepublik China): bis zum 21. Dezember 2026 Empfänger der Gerichtstexte für KI-Vorschläge, nur mit deiner ausdrücklichen Einwilligung (Art. 49 Abs. 1 lit. a DSGVO, kein Angemessenheitsbeschluss für China). Seitdem senden wir nichts mehr an DeepSeek (3.14).
- **Hostinger** (Hostinger International Ltd., Zypern; Rechenzentrum Frankfurt am Main): betreibt unseren Server, über den die KI-Anfragen verschlüsselt zu unserem eigenen KI-Rechner in Deutschland laufen, und den Server von PlatePal Tracker (Abschnitt 10). Auftragsverarbeiter nach Art. 28 DSGVO; Inhalte der KI-Anfragen werden dort nicht gespeichert.
- **OpenStreetMap** (OpenStreetMap Foundation, Vereinigtes Königreich): Wenn du eine Karte öffnest (im Feed, bei einem Teller oder als Vorschau beim Anbieten), lädt sie Kartenkacheln von tile.openstreetmap.org. Dabei erhält der Kachelserver deine IP-Adresse, die Kennung der App und welche Kartenausschnitte geladen werden, aber keine Daten aus deinem Konto. Für das Vereinigte Königreich gibt es einen Angemessenheitsbeschluss der EU.
- **Google Sign-In** und der Geocoding-Dienst deines Betriebssystems (auf Android in der Regel Google, auf iOS Apple), wenn du sie nutzt.
- **PlatePal Tracker** nur, wenn du die Verbindung aktivierst (Abschnitt 10).

## 7. Speicherdauer und Löschung

Wir speichern deine Daten, solange dein Konto besteht, und löschen sie dann so früh, wie wir sie nicht mehr brauchen. Jede Frist unten wird von einem automatischen Löschlauf durchgesetzt, dessen Ausführung wir überwachen. Du kannst dein Konto jederzeit in der App unter **Menü → Einstellungen → Konto löschen** löschen (oder ohne App, siehe [Konto löschen](https://plate-pal.de/app/delete-account)). Dann werden dein Anmeldekonto, dein Profil und deine Visitenkarte, dein privater Bereich (inklusive Allergien, Einwilligungsstand, Vertrauensdaten und Push-Token), deine Profilbilder, von dir erstellte Plates samt Bildern und Bewertungen, deine abgegebenen Bewertungen, dein Feedback-Bezug, deine KI-Nutzungszähler, deine Sperrliste, deine Freundschaftsanfragen, deine Platzanfragen sowie deine Einzelchats (einschließlich der Nachrichten deines Gesprächspartners in diesen Chats) gelöscht, und du wirst aus Freundeslisten, Kreisen und Gruppen entfernt; bei Fehlern wiederholt das System den Vorgang bis zu 7 Tage und prüft täglich auf Reste.

### Konto und Profil

| Daten | Gespeichert bis | Rechtsgrundlage (DSGVO) |
|---|---|---|
| Konto, Profil, Visitenkarte, Einstellungen, Freunde, Sperrliste, Plate-Listen | bis zur Kontolöschung (in der App oder über „Konto löschen“); erledigt innerhalb von Minuten, bei Fehlern Wiederholung bis zu 7 Tage | Art. 6 Abs. 1 lit. b; Art. 17 Abs. 1 lit. a |
| Reste nach fehlgeschlagener Löschung | werden innerhalb von 24 Stunden gefunden und gelöscht | Art. 17 Abs. 1 |
| Konten, deren E-Mail-Adresse nie bestätigt wurde und die bei keinem Plate dabei waren | 30 Tage nach der Anmeldung (die Adresse kann jemand anderem gehören) | Art. 5 Abs. 1 lit. e |
| Inaktive Konten | 24 Monate ohne Anmeldung, dann ein Hinweis per Push-Benachrichtigung, wenn du Push erlaubt hast (E-Mail verschicken wir dafür nicht), und weitere 30 Tage; jede Anmeldung in dieser Zeit stoppt die Löschung | Art. 5 Abs. 1 lit. e |
| Ersetztes oder entferntes Profilfoto; Uploads, die nirgends verwendet werden | sofort durch die App, spätestens nach 24 Stunden | Art. 17 Abs. 1 lit. a |
| KI-Einschätzung zum Foto | solange das Foto dein Profilfoto ist | Art. 6 Abs. 1 lit. f |
| Prüfanfragen zum Foto | 90 Tage nach der Entscheidung | Art. 6 Abs. 1 lit. f |
| Vertrauensstufe und Signale | täglich neu berechnet; mit dem Konto gelöscht | Art. 6 Abs. 1 lit. b und f |
| Vegane Angabe | bis zur Rücknahme oder Kontolöschung | Art. 9 Abs. 2 lit. a; Art. 17 Abs. 1 lit. b |
| Push-Token | bis zur Abmeldung, 90 Tage ohne Erneuerung oder bis zum Widerruf | § 25 Abs. 1 TDDDG, Art. 6 Abs. 1 lit. a |

### Gesundheits- und Ernährungsdaten

| Daten | Gespeichert bis | Rechtsgrundlage (DSGVO) |
|---|---|---|
| Allergien in deinem privaten Bereich | bis zum Widerruf (sofort gelöscht) oder bis zur Kontolöschung | Art. 9 Abs. 2 lit. a; Art. 17 Abs. 1 lit. b |
| Mit einem Gastgeber geteilte Allergien (Platzanfrage) | 24 Stunden nach dem Essen; sofort bei Absage, Zurückziehen, Ablauf der Anfrage oder wenn du das Teilen beendest | Art. 9 Abs. 2 lit. a; Art. 17 Abs. 1 lit. a |
| Ernährungsfilter im Konto | bis zum Widerruf (sofort gelöscht) oder bis zur Kontolöschung | Art. 9 Abs. 2 lit. a |
| Art.-9-Daten, deren Einwilligungstext sich geändert hat und die nicht erneut bestätigt wurden | 30 Tage nach Anzeige der Änderung | Art. 7, Art. 17 Abs. 1 lit. b |

### Plates und Adressen

| Daten | Gespeichert bis | Rechtsgrundlage (DSGVO) |
|---|---|---|
| Kommendes Plate, sein Foto, Bewertungen, Anfragen, Adresse | bis der Gastgeber das Plate löscht (sofort) oder das Konto löscht | Art. 6 Abs. 1 lit. b |
| **Genaue Adresse und Ankunftshinweis** | **48 Stunden nach dem Essen** | Art. 5 Abs. 1 lit. e; Art. 17 Abs. 1 lit. a |
| Platzanfragen (wer, Nachricht, Ergebnis) | unbeantwortet: ablaufen zum Essen oder nach 14 Tagen; alle gelöscht 30 Tage nach dem Essen | Art. 6 Abs. 1 lit. b; Art. 17 Abs. 1 lit. a |
| Einladungslisten eines Plates | 30 Tage nach dem Essen | Art. 17 Abs. 1 lit. a |
| Zeitweilige Sichtbarkeit deines Profils zwischen Gastgeber und Gästen | 7 Tage nach dem Essen | Art. 6 Abs. 1 lit. b |
| Vergangenes Plate als Deck-Karte (Titel, Foto, Bereich, Datum, Zahlen, Bewertungen) | bis der Gastgeber das Plate oder sein Konto löscht; der Gastgeber kann jede Karte jederzeit anonymisieren (Foto, Beschreibung, Zutaten, Allergene und genauer Kartenpunkt entfernt, Datum auf den Monat gekürzt) | Art. 6 Abs. 1 lit. b |
| Wer bei einem vergangenen Plate dabei war (Gäste-Kennungen) | für eine kommende Version geplant: 24 Monate nach dem Essen, danach nur noch Zahlen; ein Gast kann sich jederzeit selbst entfernen | Art. 5 Abs. 1 lit. c und e |
| Bewertungen | bis die bewertende Person die Bewertung oder ihr Konto löscht oder das bewertete Plate bzw. der Gastgeber gelöscht wird | Art. 6 Abs. 1 lit. b und f |

### Chats

| Daten | Gespeichert bis | Rechtsgrundlage (DSGVO) |
|---|---|---|
| Nachrichten | nach dem Timer des Chats: Voreinstellung 12 Monate; jeder Teilnehmer kann auf 90, 30, 7 Tage oder 24 Stunden verkürzen | Art. 5 Abs. 1 lit. e |
| Ganze Unterhaltung samt Nachrichten des Gesprächspartners, Lesebestätigungen, Chat-Index | sofort, wenn einer der Teilnehmer sein Konto löscht | Art. 17 Abs. 1 |
| Karten zu einem Plate (Einladung, Platzanfrage, Bewertungsbitte) | 30 Tage nach dem Essen oder nach Löschung des Plates | Art. 17 Abs. 1 lit. a |
| Unverschlüsselte Nachrichten aus der Zeit vor einer späteren Ende-zu-Ende-Verschlüsselung | eigene Nachrichten auf Anfrage; sonst die Regel des Chat-Timers | Art. 17 Abs. 1 |
| Online-Status, geöffneter Chat | laufend überschrieben; nach 5 Minuten Inaktivität zurückgesetzt | Art. 6 Abs. 1 lit. b |
| Support-Chat | 12 Monate nach dem Senden (fester Timer) | Art. 6 Abs. 1 lit. b und f |

### Meldungen und Moderation

| Daten | Gespeichert bis | Rechtsgrundlage (DSGVO) |
|---|---|---|
| Offene Meldung | bis zur Entscheidung; spätestens nach 12 Monaten geschlossen und gelöscht | Art. 6 Abs. 1 lit. f; DSA Art. 16 |
| Abgelehnte Meldung | 90 Tage nach der Entscheidung | Art. 6 Abs. 1 lit. f |
| Bestätigte Meldung: Melder-Kennung, Freitext, Nachrichtenbeleg | 90 Tage nach der Entscheidung | Art. 6 Abs. 1 lit. f; Art. 17 Abs. 3 lit. e |
| Bestätigte Meldung: Minimalvermerk (gemeldetes Konto, Grundkategorie, Maßnahme, Daten) | 12 Monate nach der Entscheidung oder nach Ende einer Sperre | Art. 6 Abs. 1 lit. f; DSA Art. 17; Art. 17 Abs. 3 lit. e |
| Melder-Kennung, wenn der Melder sein Konto löscht | sofort | Art. 17 Abs. 1 |
| Offene Meldungen über ein gelöschtes Konto | 30 Tage | Art. 17 Abs. 1 lit. a |
| E-Mail-Hash eines gesperrten Kontos, das gelöscht wurde | 12 Monate | Art. 6 Abs. 1 lit. f |
| Feedback | Text bleibt; der Bezug zu dir (Nutzerkennung, E-Mail, Gerätedaten, Kontaktdaten) wird nach 12 Monaten oder bei Kontolöschung entfernt | Art. 6 Abs. 1 lit. f; Art. 5 Abs. 1 lit. e |
| Offene Freundschaftsanfragen, offene Gruppeneinladungen | 90 Tage | Art. 5 Abs. 1 lit. e |
| Benachrichtigungs-Sperre bei Freundschaftsanfragen | 30 Tage | Art. 6 Abs. 1 lit. f |

### Einwilligungen, KI-Vorschläge, technische Daten

| Daten | Gespeichert bis | Rechtsgrundlage (DSGVO) |
|---|---|---|
| Einwilligungsstand und -verlauf | bis zur Kontolöschung | Art. 7 Abs. 1 |
| Einwilligungsverlauf nach Kontolöschung (Zweck, Version, ja/nein, Zeit; unter gehashter Kennung) | 3 Jahre ab Ende des Löschjahres | Art. 7 Abs. 1, Art. 17 Abs. 3 lit. e; §§ 195, 199 BGB |
| KI-Vorschläge (Gerichtstexte und Antworten) | **nicht gespeichert**; Verarbeitung nur für die Anfrage auf unserem eigenen Server. Bis 21.12.2026 an DeepSeek gesendete Texte: dort nach dessen Bedingungen | Art. 6 Abs. 1 lit. a |
| KI-Nutzungs- und Missbrauchszähler (Nutzerkennung, Tag, Zahlen) | 30 Tage | Art. 6 Abs. 1 lit. f |
| Server-Protokolle (Kennungen, Zähler, Fehlercodes; keine Nachrichtentexte, Adressen oder E-Mail-Adressen) | 30 Tage | Art. 6 Abs. 1 lit. f |
| Absturzberichte (nur mit Einwilligung, nicht mit dem Konto verknüpft) | 90 Tage (von Google festgelegt) | § 25 Abs. 1 TDDDG, Art. 6 Abs. 1 lit. a |
| Status der Löschläufe (keine personenbezogenen Daten) | 90 Tage | — |
| Datenbank-Sicherungen | es gibt keine; falls später Wiederherstellung zu einem Zeitpunkt aktiviert wird: 7 Tage | Art. 32 |

### Support und Verifizierung

| Daten | Gespeichert bis | Rechtsgrundlage (DSGVO) |
|---|---|---|
| Instagram-Name und Hash des Bestätigungscodes (schnellere vegane Freischaltung) | 30 Tage nach der Entscheidung, außer du zeigst den Namen auf deinem Profil (eigene Einwilligung) | Art. 6 Abs. 1 lit. a |
| Support-Chat-Nachrichten | 12 Monate nach dem Senden (fester Timer) | Art. 6 Abs. 1 lit. b und f |
| Protokoll der Team-Aktionen (Akteur, Aktion, Ziel, Begründung) | 3 Jahre | Art. 6 Abs. 1 lit. f; Art. 5 Abs. 2 |

### Was nach der Kontolöschung bleibt

Nur: der gehashte Einwilligungsverlauf (3 Jahre), ein Minimalvermerk zu bestätigten Meldungen über das Konto (Konto, Grund, Maßnahme, Daten; bis zu 12 Monate), bei gesperrten Konten ein Hash der E-Mail-Adresse (12 Monate, damit eine sofortige Neuanmeldung auffällt) und die Inhalte anderer Menschen (ihre Plates, ihre Bewertungen noch bestehender Plates, wobei du aus den Gästelisten entfernt wirst). Das Protokoll der Team-Aktionen (3 Jahre) enthält keine Inhalte deines Kontos außer Kennung, Aktion und Begründung.

## 8. Deine Rechte

Du hast das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit (Art. 20 DSGVO) und Widerspruch sowie das Recht, Einwilligungen jederzeit zu widerrufen. Eine Funktion für Auskunft oder Datenexport gibt es in der App nicht; Anfragen richtest du per E-Mail an info@plate-pal.de. Wir beantworten sie innerhalb eines Monats. Deine Profildaten kannst du außerdem jederzeit in der App einsehen, ändern und löschen. Du kannst dich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel beim Landesbeauftragten für den Datenschutz und die Informationsfreiheit Baden-Württemberg.

## 9. Kinder

PlatePal richtet sich an Personen ab 18 Jahren.

## 10. Verbindung mit PlatePal Tracker (optional)

PlatePal und PlatePal Tracker (die Ernährungstagebuch-App desselben Entwicklers) lassen sich freiwillig verbinden, wenn beide auf demselben Telefon installiert sind.

- **Zweck:** Plates, bei denen du Gast oder Gastgeber warst, in das Tagebuch des Trackers übernehmen.
- **Ablauf:** Die Verbindung startet im Tracker. PlatePal zeigt dir einen Bestätigungsbildschirm mit der maskierten E-Mail-Adresse deines Tracker-Kontos; erst mit deiner Bestätigung wird verbunden. Dazu erzeugt eine Funktion von uns ein kurzlebiges, signiertes Token und schickt es an den Tracker-Server; die App selbst sieht das Token nicht.
- **Daten bei der Verbindung:** ein pseudonymer Bezug zu deinem PlatePal-Konto (eine Prüfsumme deiner Nutzerkennung, kein Name, keine E-Mail-Adresse). Bei uns wird nur der Verbindungszeitpunkt gespeichert, nur für dich lesbar.
- **Daten pro gesendetem Plate:** Name und Beschreibung des Plates, Zutatennamen, deine Rolle (Gast oder Gastgeber) und das Datum des Plates. Das Foto wird nie gesendet. Es wird **nichts ohne deinen Tipp** gesendet; jedes Plate sendest du selbst.
- **Empfänger:** der Betreiber von PlatePal Tracker, derselbe Verantwortliche wie hier; der Server steht in Deutschland.
- **Rechtsgrundlage:** deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), freiwillig und durch Trennen jederzeit widerrufbar.
- **Speicherdauer und Trennen:** Die Verbindung besteht, bis du sie trennst oder dein Konto löschst; du kannst sie in PlatePal oder im Tracker trennen. Gesendete Plates liegen im Posteingang des Trackers 30 Tage, in deinem Tagebuch danach nach den Regeln des Trackers ([Datenschutzerklärung des Trackers](https://plate-pal.de/tracker/privacy)). Eine Kontolöschung entfernt die Verbindung auf beiden Seiten.

### 10.1 Technischer Ablauf der Verbindung und gespeicherte Daten
- **Ablauf:** Die Verbindung folgt einem PKCE-Verfahren und wird nur von dir auf demselben Telefon angestoßen. Eine Firebase-Funktion von PlatePal erzeugt ein kurzlebiges, mit Ed25519 signiertes Link-Token.
- **Tracker-Server:** Das Backend von PlatePal Tracker (Server in Deutschland, Rechenzentrum Frankfurt am Main) speichert nur eine HMAC deiner PlatePal-Nutzerkennung und das Datum der Verbindung.
- **PlatePal-Seite:** In Firestore liegt unter `TrackerLinks/{uid}` nur der Zeitpunkt der Verbindung (`linkedAt`).
- **Trennen:** Beim Trennen werden beide Einträge gelöscht.

### 10.2 Plates an den Posteingang des Trackers senden
- **Wann:** Nur nach der Verbindung und nur, wenn du in PlatePal selbst auf „Senden“ tippst.
- **Was:** PlatePal sendet den Namen, die Beschreibung und die Namen der Zutaten des Plates, das Datum des Plates und deine Rolle (Gastgeber oder Gast), zusammen mit der HMAC-Referenz, an tracker.plate-pal.de. Bei einem anonymisierten Plate nur Name und Datum. Kein Foto, kein Ort, keine Nährwerte, keine weiteren personenbezogenen Daten.
- **Speicherdauer:** höchstens 30 Tage, oder bis du das Plate im Tracker importierst oder löschst oder die Verbindung trennst.
- **Empfänger:** das Backend von PlatePal Tracker, derselbe Verantwortliche wie hier.

### 10.3 Teilen per Deep-Link zwischen beiden Apps
Das Teilen per Deep-Link zwischen PlatePal und PlatePal Tracker bleibt auf deinem Gerät. Daran ist kein Server beteiligt.

## 11. Web-App
PlatePal gibt es auch im Browser unter https://use.plate-pal.de. Die Web-App nutzt dasselbe Konto und dasselbe Firebase-Backend wie die App. Für sie gilt diese Datenschutzerklärung mit folgenden Ergänzungen.

### 11.1 Was im Browser gespeichert wird
Wir setzen keine Cookies und kein Tracking ein. Im Speicher deines Browsers legen wir nur ab, was für den Dienst technisch notwendig ist (§ 25 Abs. 2 Nr. 2 TDDDG); eine Einwilligung ist dafür nicht nötig:

| Eintrag | Zweck | Wann |
|---|---|---|
| IndexedDB `firebaseLocalStorageDb` | deine Anmeldesitzung (Firebase Authentication) | nach der Anmeldung, bis zur Abmeldung |
| IndexedDB `firebase-heartbeat-database` | technische Kennung der Firebase-Bibliothek (SDK-Version, Datum), die mit Anfragen an Firebase übermittelt wird | ab dem ersten Aufruf |
| localStorage `firebase:host:…` | Adresse des Datenbankservers (Firebase Realtime Database) | ab dem ersten Aufruf |
| localStorage `flutter.…` | deine Einstellungen in der App, z. B. Design, Sprache, Einwilligungen | nach der Anmeldung |

Du kannst diese Einträge jederzeit über die Einstellungen deines Browsers löschen; danach musst du dich neu anmelden.

### 11.2 Keine Inhalte von Dritten beim Laden
Die Web-App lädt Programmcode, Schriften und die Firebase-Bibliothek von unserer eigenen Adresse, nicht von fremden Servern oder CDNs. Verbindungen gehen nur zu den Firebase-Diensten von Google (siehe Abschnitt zu Google Firebase) und, wenn du die Karte öffnest, zu den Kartenservern von OpenStreetMap.

### 11.3 Anmeldung mit Google
Wenn du dich mit Google anmeldest, öffnet sich ein Anmeldefenster von Google. Dabei lädt dein Browser Inhalte von Google (u. a. apis.google.com und accounts.google.com); Google erhält dabei deine IP-Adresse und Browserdaten. Das geschieht nur, wenn du diese Anmeldung wählst (Art. 6 Abs. 1 lit. b DSGVO).

### 11.4 Adresssuche und Standort
Wenn du in der Web-App eine Adresse eingibst oder „Aktuellen Standort verwenden“ wählst, senden wir die Adresse bzw. die Koordinaten an unseren Server (Firebase Cloud Functions, Region europe-west1). Er leitet sie an den Geocoding-Dienst Nominatim der OpenStreetMap Foundation (Vereinigtes Königreich; Angemessenheitsbeschluss der EU-Kommission) weiter, um Koordinaten oder Ortsnamen zu ermitteln. OpenStreetMap erhält dabei keine Kontodaten, sondern nur die Adresse oder Koordinaten, die IP-Adresse unseres Servers und eine allgemeine App-Kennung. Wir speichern und protokollieren die Adresse oder Koordinaten dabei nicht; zum Schutz vor Missbrauch zählen wir nur die Anfragen je Konto und Tag. Rechtsgrundlage ist die Erbringung der von dir gewünschten Funktion (Art. 6 Abs. 1 lit. b DSGVO). Den Standort fragt dein Browser nur ab, wenn du die Schaltfläche antippst und es erlaubst; wir füllen daraus nur Stadt und Stadtteil aus.

### 11.5 Was im Browser fehlt
Push-Benachrichtigungen, Erinnerungen und Absturzberichte gibt es in der Web-App nicht. Dafür werden dort keine Daten verarbeitet.

## 12. Änderungen

Wir passen diese Erklärung an, wenn sich die App ändert. Es gilt die hier veröffentlichte Fassung. Bei wesentlichen Änderungen, die eine Einwilligung betreffen, fragen wir dich in der App erneut.

Änderungsverlauf: Dezember 2026: Vertrauen & Privatsphäre (App 1.3)
