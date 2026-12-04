## V1.269
- Hallenturnier-Rechner: „Neu würfeln“ erstellt jetzt bei jedem Klick eine vollständig neue, gewichtete Zufallsverteilung statt überwiegend dieselbe feste Spielerverteilung mit gelegentlich wechselnder Turnierzuordnung.
- Die bestehenden Regeln bleiben erhalten: Bastian, Maximilian Rohbeck und Lucas Stegmair sind bei allen drei Turnieren gesetzt; alle aktiven Spieler werden mindestens einmal berücksichtigt; 8 bzw. bei Bedarf 9 Spieler pro Turnier; stärkere Spieler werden bei zusätzlichen Einsätzen bevorzugt.
- Die Zufallsauswahl nutzt neue Zufallswerte pro Auslosung und berücksichtigt weiterhin eine möglichst ausgeglichene Teamstärke und Kadergröße.
- Interne Versionskennung, Fußzeile, `version.json` und Service-Worker-Cache auf **V1.269** synchronisiert.

## V1.268
- Fehler der automatischen Versionsprüfung behoben: Die interne `APP_VERSION` war noch auf **1.263** gesetzt, obwohl `version.json`, Service Worker und sichtbare Versionsanzeige bereits neuere Versionen auswiesen. Dadurch wurde fälschlich wiederholt ein Update angeboten.
- Interne Versionskennung, Fußzeile, `version.json` und Service-Worker-Cache auf **V1.268** synchronisiert.

## V1.267
- Die separate Kachel **„Ergebnis / Variante“** auf der Seite „Aufstellung“ wird nicht mehr angezeigt. Die zugehörigen DOM-Elemente bleiben intern erhalten, damit bestehende Berechnungsfunktionen nicht beeinträchtigt werden.
- Versionsanzeige, Versionsdatei und Service-Worker-Cache auf **V1.267** aktualisiert.

## V1.266
- Die nicht mehr benötigte Kachel **„Aufwärmen“** wurde aus den Bereichen Training und Spieltag entfernt. Die zugehörige separate Aufwärmseite wurde vollständig entfernt.
- Die Navigation **„Spieltags-Checkliste“** wurde repariert: Der Modus `checklist` ist jetzt in der Browser-Navigation registriert und lässt sich wieder öffnen.
- Versionsanzeige, Versionsdatei und Service-Worker-Cache auf **V1.266** aktualisiert.

## V1.265
- Den erklärenden Text auf der Seite „Autom. Wechselplanung“ entfernt. Die Berechnungslogik und alle Funktionen der automatischen Wechselplanung bleiben unverändert.

## V1.264
- Hallenturnier-Rechner: Spieler „Maximilian Rohbeck“ wird in der Berechnung und Ergebnisliste einheitlich als **„Maximilian R.“** angezeigt.
- Der bisherige Excel-Importname „Maximilia R.“ bleibt aus Kompatibilitätsgründen als Alias gültig; zusätzlich wird „Maximilian R.“ erkannt.
- Den erklärenden Absatz unter „Spielerkader für die drei Hallenturniere zusammenstellen“ entfernt.

## V1.263
- Den Rechner „Spielerkader für die drei Hallenturniere zusammenstellen“ von der Startseite auf die Seite „Hallenturniere“ verschoben.
- Den Rechner unterhalb der vier Turnier-Kacheln durch einen Trennstrich abgesetzt.
- Die Verteilung berücksichtigt weiterhin ausschließlich Egenburg, Sulzemoos und Amperland; Bastian, Rohbeck und Stegmair sind bei allen drei Turnieren gesetzt.
- Nach Klick auf „Spieler würfeln“ werden alle aktiven Spieler aus Excel auf die drei Turniere verteilt. Jeder aktive Spieler wird mindestens einmal berücksichtigt; die Spielerwerte bestimmen die Priorisierung für zusätzliche Einsätze.

## V1.261
- Die separate Startseiten-Kachel **„Nikolausturnier 2026“** wurde entfernt. Das Turnier wird jetzt als eigener Eintrag zusammen mit Egenburg, Sulzemoos und Amperland innerhalb der Übersicht **„Hallenturniere“** angezeigt.
- Der Eintrag **„Nikolausturnier 2026“** öffnet weiterhin die bestehende Turnierseite mit Mannschaften, Spielplan und Live-Ergebnisanzeige.
- Die Zurück-Schaltfläche der Nikolausturnier-Seite führt jetzt zur übergeordneten Hallenturnier-Übersicht.
- Kader-Rechner bleibt ausgeblendet; gespeicherte Regeln und Berechnungslogik bleiben erhalten.
- Versionsanzeige, Versionsdatei und Service-Worker-Cache auf **V1.261** aktualisiert.

## V1.260
- Die Startseiten-Kachel **„Hallenturniere“** hat jetzt dieselbe Breite wie alle übrigen Startseiten-Kacheln; die bisherige Vollbreite wurde entfernt.
- Die Kacheln sind so angeordnet, dass **„Nikolausturnier 2026“** unter **„Hallenturniere“** erscheint. Auf schmalen Bildschirmen stehen die beiden Kacheln ebenfalls direkt untereinander.
- Die Kachel **„Timer & Stoppuhr“** bleibt erhalten und nutzt auf breiten Bildschirmen die freie rechte Rasterspalte neben „Hallenturniere“.
- Versionsanzeige, Versionsdatei und Service-Worker-Cache auf **V1.260** aktualisiert.

## V1.259
- Der Kader-Rechner „Spielerkader für die Hallenturniere zusammenstellen“ wurde vorübergehend von der Startseite ausgeblendet. Die Berechnungslogik und die festgehaltenen Regeln bleiben im Projekt erhalten und können später wieder aktiviert werden.
- Auf der Startseite sind jetzt zwei separate Kacheln sichtbar: **„Hallenturniere“** und **„Nikolausturnier 2026“**.
- Die Kachel „Nikolausturnier 2026“ öffnet die bestehende Turnierseite direkt; die Mannschaftsübersicht, der Spielplan und die Live-Ergebnisanzeige bleiben unverändert.
- Die Hallenturniere-Übersicht enthält weiterhin Egenburg, Sulzemoos und Amperland.
- Versionsanzeige, Versionsdatei und Service-Worker-Cache auf **V1.259** aktualisiert.

## V1.258
- Die Startseiten-Kachel **„Nikolausturnier 2026“** wurde in die neue übergeordnete Kachel **„Hallenturniere“** verschoben. Die bestehende Nikolausturnier-Seite mit Mannschaften, Spielplan, Ergebnisabfrage und myTMAN-Link bleibt inhaltlich erhalten.
- Im Bereich „Hallenturniere“ sind außerdem **Hallenturnier Egenburg**, **Hallenturnier Sulzemoos** und **Hallenturnier Amperland** aufgeführt.
- Unterhalb der Hallenturniere-Kachel auf der Startseite wurde ein Kader-Rechner ergänzt. Er berücksichtigt die aktiven Spieler aus der aktuellen Excel-Datei und die dort hinterlegten Spielerwerte.
- Bastian, Maximilian Rohbeck und Lucas Stegmair sind in allen drei Kadern fest gesetzt. Die übrigen Spieler werden nach Spielerqualität möglichst ausgeglichen verteilt; jeder aktive Kaderspieler wird mindestens einem Turnier zugeordnet.
- Die Kadergröße kann zwischen 8 und 9 Spielern pro Turnier gewählt werden. Wenn die vollständige Berücksichtigung aller Spieler mit 8 nicht möglich ist, erhöht der Rechner automatisch auf 9. Ergebnisse werden lokal gespeichert und bei geänderten Kader- oder Spielerwerten verworfen.
- Die bisherige Nikolausturnier-Seite ist jetzt über die Hallenturniere-Übersicht erreichbar; die Zurück-Navigation führt zur Hallenturniere-Seite.
- Versionsanzeige, Versionsdatei und Service-Worker-Cache auf **V1.258** aktualisiert.

## V1.257
- Die nicht zuverlässig abrufbare Turniertabelle wurde vollständig von der Seite **„Nikolausturnier 2026“** entfernt.
- Die Live-Ergebnisabfrage für die 12 U11-Spiele bleibt erhalten und fragt weiterhin alle 60 Sekunden ab.
- Button- und Statusmeldungen beziehen sich jetzt ausschließlich auf Spielstände; es werden keine Turniertabellen mehr abgefragt oder angezeigt.
- Der Link zum Öffnen des vollständigen Turnierplans auf myTMAN bleibt bestehen.
- Versionsanzeige, Versionsdatei und Service-Worker-Cache auf **V1.257** aktualisiert.

## V1.256
- Die falsche BFV-Ligatabelle wurde aus der Seite **„Nikolausturnier 2026“** entfernt. Die separate Liga-Seite bleibt unverändert.
- Unterhalb des Turnierspielplans wird jetzt die **Turniertabelle des Nikolausturniers** von der öffentlichen myTMAN-Seite (Turnier-ID 12894) abgefragt.
- Die Tabelle wird nur angezeigt, wenn beim Abruf eine passende Mannschafts- und Punkte-Tabelle erkannt wird und alle vier Turniermannschaften eindeutig darin enthalten sind. Sonst bleibt sie leer und es erscheint ein Hinweis; es werden keine BFV-Ligadaten als Ersatz verwendet.
- Die gemeinsame Aktualisierung fragt weiterhin alle 60 Sekunden Spielstände ab und versucht nun zusätzlich, die Turniertabelle zu übernehmen. Manueller Aktualisierungsbutton entsprechend benannt.
- Versionsanzeige, Versionsdatei und Service-Worker-Cache auf **V1.256** aktualisiert.

## V1.255
- Auf der Seite **„Nikolausturnier 2026“** unterhalb des Spielplans eine vollständige U11-Ligatabelle ergänzt.
- Die Tabelle verwendet dieselbe zentrale Datenquelle wie die bestehende Liga-Seite; dadurch sind beide Anzeigen identisch und werden gemeinsam aktualisiert.
- SpVgg Erdweg U11 wird in der Tabelle hervorgehoben.
- Tabellenstand als 22.11.2026 gekennzeichnet; zusätzlich ist ein Link zur offiziellen BFV-Mannschaftsseite vorhanden.
- Versionsanzeige, Versionsdatei und Service-Worker-Cache auf **V1.255** aktualisiert.

## V1.254
- Auf der Seite **„Nikolausturnier 2026“** eine Ergebnisabfrage für den öffentlichen myTMAN-Turnierplan (Turnier-ID 12894) ergänzt.
- Die PWA versucht beim Öffnen der Seite und anschließend alle 60 Sekunden, die öffentliche myTMAN-Seite direkt abzurufen; eine manuelle Aktualisierung ist ebenfalls möglich.
- Ergebnisse werden ausschließlich übernommen, wenn Spielnummer, beide Mannschaften und ein ausdrücklich als Ergebnis gekennzeichnetes Score-Feld eindeutig erkannt werden.
- Bei fehlendem Zugriff, CORS-Blockade oder unbekanntem Seitenformat bleiben die Ergebnisfelder leer und die PWA zeigt einen entsprechenden Hinweis. Es werden keine Spielstände geschätzt oder aus Uhrzeiten abgeleitet.
- Die Einbettung aus der verworfenen V1.254-Variante wurde nicht übernommen; Grundlage ist V1.253.
- Versionsanzeige, Versionsdatei und Service-Worker-Cache auf **V1.254** aktualisiert.

## V1.253
- Die Positionsanzeige auf der Seite **„Nikolausturnier 2026“** wird jetzt dynamisch aus dem Excel-Blatt **„Positionspriorität“** erzeugt. Angezeigt wird die höchste hinterlegte Feldspieler-Priorität; Torwart-Prioritäten werden bei Feldspielern übersprungen.
- Beim Öffnen der Nikolausturnier-Seite werden die Positionsprioritäten erneut direkt aus der aktuellen Excel-Datei geladen. Änderungen an Excel werden damit beim nächsten Öffnen der Seite übernommen, ohne dass die PWA neu veröffentlicht werden muss.
- Die Torhüter bleiben separat aufgeführt und erhalten weiterhin keine Positionsanzeige.
- Versionsanzeige, Versionsdatei und Service-Worker-Cache auf **V1.253** aktualisiert.

## V1.252
- In der Nikolausturnier-Übersicht werden bei den beiden Torhütern keine Angaben zur besten oder bevorzugten Position mehr angezeigt.
- Versionsanzeige, Versionsdatei und Service-Worker-Cache auf **V1.252** aktualisiert.

## V1.251
- Nikolausturnier: Trainerzuordnung ergänzt – Team I: Johannes, Team II: Mike.

## V1.250
- Die Beschreibung der Startseiten-Kachel **„Nikolausturnier 2026“** verwendet jetzt die offiziellen Mannschaftsnamen **SpVgg Erdweg U11 (I)** und **SpVgg Erdweg U11 (II)** statt „Team Rot“ und „Team Gelb“.
- Die internen Teamfarben und die bestehenden Mannschaftsaufstellungen bleiben unverändert.
- Versionsanzeige, Versionsdatei und Service-Worker-Cache auf **V1.250** aktualisiert.

## V1.249
- Die Mannschaftsbezeichnungen auf der Seite **„Nikolausturnier 2026“** auf **SpVgg Erdweg U11 (I)** und **SpVgg Erdweg U11 (II)** geändert; die Zuordnung zu den bisherigen roten und gelben Teamkarten bleibt bestehen.
- Bei allen Spielern werden die bevorzugten Positionen angezeigt. Für Spieler ohne hinterlegte Positionspriorität wird die höchste Positionsbewertung verwendet; bei Gleichstand werden beide Positionen genannt.
- Beim Torwart Maximilian M. wird zusätzlich seine beste Feldposition **Abwehr** ausgewiesen, da er im Turnier als Torwart eingesetzt wird.
- Versionsanzeige, Versionsdatei und Service-Worker-Cache auf **V1.249** aktualisiert.

## V1.248
- Den erklärenden Hinweistext unterhalb des U11-Spielplans auf der Seite **„Nikolausturnier 2026“** entfernt.
- Versionsanzeige, Versionsdatei und Service-Worker-Cache auf **V1.248** aktualisiert.

## V1.247
- Unterhalb der Teamaufstellungen auf der Seite **„Nikolausturnier 2026“** wird jetzt der U11-Spielplan aus den bereitgestellten Hin- und Rückrunden-Screenshots angezeigt.
- Alle U10-Begegnungen wurden ausgelassen. Aufgeführt sind die U11-Spiele mit Spielnummer, Beginnzeit und Begegnung; die beiden Erdweg-Mannschaften sind hervorgehoben.
- Versionsanzeige, Versionsdatei und Service-Worker-Cache auf **V1.247** aktualisiert.

## V1.245
- Neue Startseiten-Kachel **„Nikolausturnier 2026“** ergänzt.
- Eigene Turnierseite mit den fest vorgegebenen Mannschaften **Team Rot** und **Team Gelb** hinzugefügt.
- Beide Teams zeigen den jeweiligen Torwart separat sowie alle sieben Feldspieler in der angegebenen Reihenfolge.
- Die Teamzusammenstellung ist statisch und verändert weder den Spielerkader noch die Trainings- oder Wechselplanung.
- Versionsanzeige, Versionsdatei und Service-Worker-Cache auf **V1.245** aktualisiert.

## V1.244
- Die in `Spielerwerte.xlsx` hinterlegten Spielernamen sind jetzt die verbindlichen Anzeigenamen in der gesamten PWA.
- Die gekürzten Excel-Namen (z. B. `Lukas B.`, `Lukas K.`, `Lucas S.` und `Maximilian M.`) werden auf die bisherigen internen Spieler-IDs abgebildet. Dadurch bleiben Aufstellungsregeln, Positionsbewertungen, Wechselplanung und gespeicherte Daten erhalten.
- Die Zuordnung wird auch für Positionsprioritäten, Trikotnummern und die Spielerkader-Übersicht verwendet; neue Excel-Spieler wie Jonas und Florian bleiben automatisch verfügbar.
- Die Excel-Datei bleibt unverändert und weiterhin die zentrale Quelle für Spieleranzeigen und Spielerdaten.
- Versionsanzeige, Versionsdatei und Service-Worker-Cache auf **V1.244** aktualisiert.

## V1.243
- Johannes Suppmair aus dem Fallback-Spielerdatensatz, den Positions-/Seitenpräferenzen, den Anzeige-Namensregeln und der bevorzugten Ersatzliste entfernt.
- Zusätzliche globale Ausschlussprüfung: Der Spieler wird auch dann nicht importiert oder in Auswahl und Berechnungen aufgenommen, falls ein alter Excel-Stand ihn noch enthält.
- Die Excel-Datei bleibt unverändert und weiterhin die zentrale Quelle für aktive Spielerdaten.
- Versionsanzeige, Versionsdatei und Service-Worker-Cache auf **V1.243** aktualisiert.

## V1.242
- Fehler in der Browser-Navigation behoben: Die internen Bereiche **Spielgruppen** (`teams`) und **Trainingsgruppen** (`trainingStrengthGroups`) sind wieder als gültige Navigationsziele registriert.
- Beide Bereiche lassen sich wieder über die Kacheln unter „Training“ öffnen; die vorhandenen Auswahl-, Berechnungs- und Zurück-Funktionen bleiben erhalten.
- Versionsanzeige, Versionsdatei und Service-Worker-Cache auf **V1.242** aktualisiert.

## V1.241
- Die separate Kachel und Seite **„Wechselplanung“** (manuelle Planung) aus dem Spieltagsbereich entfernt.
- Die **automatische Wechselplanung** bleibt als einzige Wechselplanungsseite erhalten und weiterhin manuell bearbeitbar.
- Die gemeinsame Spielerauswahl zur Bearbeitung der Positionen in der automatischen Wechselplanung bleibt erhalten.
- Versionsanzeige, Versionsdatei und Service-Worker-Cache auf **V1.241** aktualisiert.

## V1.239
- Ligatabelle anhand des neuen BFV-Screenshots vom 22.11.2026 vollständig aktualisiert.
- SpVgg Erdweg U11 steht nach 9 Spielen mit 5 Siegen, 1 Unentschieden, 3 Niederlagen, 31:32 Toren, -1 Tordifferenz und 16 Punkten auf Platz 5.
- Alle zehn Mannschaften und Tabellenwerte wurden entsprechend dem Screenshot aktualisiert.
- Versionsanzeige, Versionsdatei und Service-Worker-Cache auf **V1.239** aktualisiert.

## V1.238
- Neues Heim-Punktspiel vom 22.11.2026 gegen VfL Egenburg U11 in die Spielhistorie aufgenommen.
- Ergebnis aus Sicht der SpVgg Erdweg: 4:2.
- Versionsanzeige, Versionsdatei und Service-Worker-Cache auf **V1.238** aktualisiert.

## V1.237
- Ligatabelle anhand des vom Trainer am 16.11.2026 bereitgestellten BFV-Screenshots aktualisiert.
- (SG) Vierkirchen/Petershausen U11: 8 Spiele, 4 Siege, 0 Unentschieden, 4 Niederlagen, 28:38 Tore, -10 Tordifferenz, 12 Punkte.
- (SG) Amperland U11 3: 8 Spiele, 2 Siege, 0 Unentschieden, 6 Niederlagen, 34:38 Tore, -4 Tordifferenz, 6 Punkte.
- Die übrigen Tabellenwerte wurden entsprechend dem Screenshot beibehalten.
- Versionsanzeige, Versionsdatei und Service-Worker-Cache auf **V1.237** aktualisiert.

## V1.235
- Browser-Navigation über die History API ergänzt: Wechsel zwischen Startseite und App-Bereichen werden im Zurück-/Vorwärts-Verlauf des Browsers gespeichert.
- Die Browser-Zurück- und Vorwärts-Funktion sowie die Zurück-Taste auf Android navigieren dadurch zwischen den zuvor geöffneten App-Bereichen, ohne die HTML-Datei vollständig neu zu laden.
- Interne Zurück-Schaltflächen verwenden den vorhandenen Verlauf, sofern das Ziel der vorherige Bereich war.
- Geöffnete Spielerauswahl- und Bearbeitungsdialoge werden als eigener Verlaufsschritt behandelt; Zurück schließt zuerst den Dialog.
- Beim Wiederherstellen einer Seite wird eine vorhandene automatische Wechselplanung angezeigt, statt sie erneut zu berechnen und manuelle Anpassungen zu überschreiben.
- Versionsanzeige, Versionsdatei und Service-Worker-Cache auf **V1.235** aktualisiert.

## V1.234
- Automatische Versionsprüfung beim Start, bei Rückkehr in die App, bei wiederhergestellter Internetverbindung und anschließend alle 15 Minuten ergänzt.
- Neue veröffentlichte Versionen werden über eine nicht zwischengespeicherte `version.json` erkannt; bei Abweichungen erscheint ein Aktualisierungshinweis.
- Der Service Worker wird aktiv auf Updates geprüft; neue Versionen werden nach erfolgreicher Installation automatisch aktiviert und die App lädt sich neu.
- Eine Schaltfläche „Jetzt aktualisieren“ ermöglicht das manuelle Anstoßen des Updates.
- Im Footer wird die installierte App-Version angezeigt; zusätzlich erscheint der Zeitpunkt der letzten erfolgreichen Versionsprüfung.
- Service-Worker-Cache auf **V1.234** aktualisiert.

## V1.233
- Ligatabelle anhand des vom Trainer bereitgestellten BFV-Screenshots vom 14.11.2026 aktualisiert.
- SpVgg Erdweg U11 steht nach 8 Spielen mit 4 Siegen, 1 Unentschieden, 3 Niederlagen, 27:30 Toren, -3 Tordifferenz und 13 Punkten auf Platz 5.
- Alle zehn Mannschaften und Tabellenwerte wurden entsprechend dem Screenshot aktualisiert.

## V1.232
- Neues Punktspiel vom 14.11.2026 gegen Haimhausen U11 in die Spielhistorie aufgenommen.
- Auswärtsergebnis aus Sicht der SpVgg Erdweg: 1:6.
- Sichtbare Versionsanzeige und Service-Worker-Cache auf **V1.232** aktualisiert.

## V1.231
- Die automatische Wechselplanung übernimmt jetzt vor der Berechnung die zuletzt berechnete Aufstellung aus „Anwesende Spieler & Positionen“.
- Das 1. Viertel bleibt identisch zur Ausgangsaufstellung: Formation, Torwart, Spieler und konkrete Positionen werden unverändert übernommen.
- Für die weiteren Viertel werden die Wechsel darauf aufbauend berechnet. Spieler, die aus der Ausgangsaufstellung auf dem Feld bleiben, behalten möglichst ihren bisherigen Platz; freie Positionen werden anhand der hinterlegten Positionswerte besetzt.
- Wurde die Formation oder Anwesenheitsauswahl nach der letzten Aufstellungsberechnung geändert, fordert die App dazu auf, zunächst die Aufstellung erneut zu berechnen.
- Die automatische Wechselplanung bleibt anschließend wie bisher manuell bearbeitbar.
- Sichtbare Versionsanzeige und Service-Worker-Cache auf **V1.231** aktualisiert.

## V1.230
- Die vier aktiven TPD-Phasen wurden auf 16 nachvollziehbare Trainingsformen aus veröffentlichten DFB- bzw. BFV-Quellen umgestellt.
- Die ursprünglichen Übungsbezeichnungen und Übungsaufbauten wurden, soweit verfügbar, an die offiziellen DFB-/BFV-Formen angelehnt und sprachlich für die U11 aufbereitet.
- Jede Übung enthält jetzt einen Quellenlink, über den die Originalbeschreibung und die dort veröffentlichte Aufbau-Grafik geöffnet werden können. Die fremden Grafiken werden nicht kopiert oder in der PWA neu gehostet.
- Die bisherige ältere Trainingsplanung vor dem TPD-Umbau sowie alle übrigen App-Bereiche bleiben unverändert.
- Sichtbare Versionsanzeige und Service-Worker-Cache auf **V1.230** aktualisiert.

## V1.227
- Sichtbare Spielernamen verkürzt: Maximilian Rohbeck → Rohbeck, Maximilian Mätzig → Mätzig, Lucas Stegmair → Stegi, Lukas Bühling → Bühling, Lukas Kreitmair → Kreitmair und Johannes Suppmair → Suppmair.
- Die internen Spielernamen bleiben unverändert, damit Excel-Zuordnung, Spielerwerte, Trikotnummern, Kaderstatus und Berechnungslogik weiterhin auf den bestehenden Datensätzen basieren.
- Die Kurzformen werden in den Spieleransichten, Aufstellungen, Wechselplanungen und Auswahl-/Bearbeitungsdialogen verwendet.
- Sichtbare Versionsanzeige und Service-Worker-Cache auf **V1.227** aktualisiert.

## V1.226
- Auf der Seite „Verletzungen“ den einleitenden Informationshinweis sowie den zusätzlichen Untertitel entfernt.
- Die Abschnittsüberschriften zeigen nur noch **VERLETZUNGEN** und **VORERKRANKUNGEN UND GESUNDHEITLICHE PROBLEME**; die Präfixe „Teil 1:“ und „Teil 2:“ wurden entfernt.
- Inhalte und aufklappbare Einträge der Verletzungs- und Gesundheitsinformationen bleiben unverändert.
- Sichtbare Versionsanzeige und Service-Worker-Cache auf **V1.226** aktualisiert.

## V1.225
- Neue Kachel **„Verletzungen“** auf der Startseite direkt nach „Spielerkader“ und vor „Spielhistorie“ ergänzt.
- Neue Seite „Verletzungen“ mit aufklappbaren Einträgen zu allen Verletzungen sowie Vorerkrankungen und gesundheitlichen Problemen aus der bereitgestellten Word-Datei.
- Die Einträge enthalten die vollständigen Abschnitte aus der Quelldatei (Beschreibung, Symptome und Diagnose sowie Erste Hilfe und Behandlung); die ursprünglichen Formulierungen wurden beibehalten.
- Ergänzender Hinweis in der App: Die Informationen ersetzen keine aktuelle Erste-Hilfe-Ausbildung oder medizinische Beurteilung; bei medizinischen Notfällen ist der Rettungsdienst unter 112 zu verständigen.
- Sichtbare Versionsanzeige und Service-Worker-Cache auf **V1.225** aktualisiert.

## V1.224
- Im neuen TPD-Trainingsplan wurden die zusätzlichen Kennzeichnungen „Station 1“ bis „Station 4“ oberhalb der Phasenüberschriften entfernt.
- Die eigentlichen Phasenüberschriften **Aktivierung**, **Spielphase 1**, **Zwischenblock** und **Spielphase 2** sowie deren Inhalte und Funktionen bleiben unverändert.
- Die ausgeblendete bisherige Trainingsplanung bleibt weiterhin als Archiv erhalten.
- Sichtbare Versionsanzeige und Service-Worker-Cache auf **V1.224** aktualisiert.

## V1.223
- Die bisherige Trainingsplanung wurde durch einen neuen 90-Minuten-Ablauf nach der „Trainingsphilosophie Deutschland“ ergänzt: Aktivierung (15 Min.), Spielphase 1 (30 Min.), Zwischenblock (15 Min.) und Spielphase 2 (30 Min.).
- Für jede Phase stehen mehrere U11-gerechte Trainingsformen mit Ziel, Aufbau, Ablauf, Coachingpunkten, Variationen und Material zur Auswahl.
- Übungen können je Phase manuell ausgewählt oder zufällig neu zusammengestellt werden; die Auswahl wird lokal auf dem Gerät gespeichert.
- Die Leitgedanken Freude, Intensität und Wiederholung sowie DFB-Organisationshinweise zu kleinen Spielformen, mehreren Feldern und kurzen Pausen wurden in die Trainingsplan-Seite aufgenommen.
- Die bisherigen Trainingseinheiten wurden nicht gelöscht, sondern in der HTML-Datei ausgeblendet und als Archiv für eine mögliche spätere Wiederverwendung erhalten.
- Die übrigen Trainingsfunktionen (Trainingsgruppen, Spielgruppen, Aufwärmen und bestehende App-Bereiche) bleiben bestehen.
- Sichtbare Versionsanzeige und Service-Worker-Cache auf **V1.223** aktualisiert.

## V1.222

- Automatische Wechselplanung angepasst: Wenn Rohbeck und Mätzig beide anwesend sind und nicht alle Spieler ein Pausenviertel erhalten können, wird Mätzig weiterhin bevorzugt einmal auf die Bank gesetzt.
- Rohbeck darf als Torwart durchspielen, damit möglichst die Feldspieler ihre Pausen erhalten; er wird bei knappen Bankplätzen nicht mehr vor einem Feldspieler zum Aussetzen ausgewählt.
- Bei der Verteilung der übrigen Pausen werden weiterhin zuerst möglichst viele unterschiedliche Spieler berücksichtigt; innerhalb der Feldspieler erhalten stärkere Spieler tendenziell mehr Spielzeit.
- Die bisherige manuelle Wechselplanung sowie alle übrigen Funktionen bleiben unverändert.
- Sichtbare Versionsanzeige und Service-Worker-Cache auf **V1.222** aktualisiert.

## V1.221

- Die automatische Wechselplanung verteilt die Bankpausen jetzt gezielt so, dass möglichst jeder anwesende Spieler mindestens ein Viertel aussetzt.
- Ab zehn anwesenden Spielern erhält jeder Spieler mindestens ein Pausenviertel; die Spielzeit bleibt dabei möglichst nach Spielerwerten gewichtet.
- Bei acht oder neun Spielern werden die verfügbaren Pausen auf möglichst viele unterschiedliche Spieler verteilt. Wenn Rohbeck und Mätzig beide anwesend sind, erhalten beide vorrangig jeweils ein Pausenviertel; weitere Spielerpausen gehen bevorzugt an Spieler mit niedrigeren Spielerwerten.
- Bei weniger als zehn Spielern zeigt die Übersicht zusätzlich an, welche Spieler aufgrund der begrenzten Anzahl an Bankplätzen durchspielen müssen.
- Manuelle Wechselplanung und alle übrigen Funktionen bleiben unverändert.
- Sichtbare Versionsanzeige und Service-Worker-Cache auf **V1.221** aktualisiert.

## V1.220

- Ligatabelle anhand des bereitgestellten BFV-Screenshots vom **08.11.2026** aktualisiert.
- Alle zehn Mannschaften mit den Tabellenwerten nach sieben Spielen übernommen: Siege/Unentschieden/Niederlagen, Tore, Tordifferenz und Punkte.
- Die **SpVgg Erdweg U11 steht auf Platz 4** mit **13 Punkten** und einem Torverhältnis von **26:24**.
- Sichtbare Versionsanzeige und Service-Worker-Cache auf **V1.220** aktualisiert.

## V1.219

- Neues Heim-Punktspiel vom **08.11.2026** in die Spielhistorie aufgenommen.
- **SpVgg Erdweg U11 – SV Sulzemoos U11**, Ergebnis **2:2**.
- Das Spiel wird als Unentschieden dargestellt; Mannschaftsreihenfolge und Ergebnisanzeige richten sich nach dem Heimspiel.
- Sichtbare Versionsanzeige und Service-Worker-Cache auf **V1.219** aktualisiert.

## V1.218

- Neue Kachel **„autom. Wechselplanung“** im Bereich **Spieltag** ergänzt.
- Die Seite berechnet die Besetzung aller vier Viertel automatisch anhand der anwesenden Spieler, der Spielerwerte und der hinterlegten Positionsprioritäten.
- Jeder anwesende Spieler wird mindestens einmal eingeplant; bei ausreichend großem Kader (ab 10 Spielern) setzt jeder mindestens ein Viertel aus.
- Stärkere Spieler erhalten tendenziell mehr Spielzeit; die geplanten Minuten und Pausen je Spieler werden übersichtlich zusammengefasst.
- Rohbeck und Mätzig werden – sofern beide anwesend und die Kadergröße passend ist – jeweils zwei aufeinanderfolgende Viertel im Tor sowie mindestens ein Viertel als Feldspieler eingeplant.
- Die bisherige manuelle **Wechselplanung** bleibt unverändert erhalten.
- Sichtbare Versionsanzeige und Service-Worker-Cache auf **V1.218** aktualisiert.

## V1.217

- Auf der Seite **Spielgruppen** ist der Torwart jetzt ausdrücklich optional.
- Neue Option **„Ohne Torwart spielen (Minitore)“**: Alle ausgewählten Kinder werden als Feldspieler auf die ausgewählten 2, 3 oder 4 Teams verteilt.
- Beim Aktivieren des Minitor-Modus werden vorhandene TW-Markierungen entfernt und die Torwart-Kontrollen deaktiviert; bei bereits berechneten Gruppen wird die Verteilung direkt aktualisiert.
- Ohne aktivierten Minitor-Modus bleibt die TW-Auswahl weiterhin freiwillig; es muss kein Torwart markiert werden.
- Die Team-Auswahl mit bis zu vier Mannschaften aus V1.216 bleibt erhalten.
- Sichtbare Versionsanzeige und Service-Worker-Cache auf **V1.217** aktualisiert.

## V1.216

- Die Seite **Spielgruppen** bietet jetzt auch **4 Mannschaften** zur Auswahl.
- Die vier Teams werden möglichst gleichmäßig nach Spieleranzahl und Spielerstärke aufgeteilt; je Mannschaft sind bis zu vier Spieler zunächst auf dem Feld, weitere Spieler werden als Auswechselspieler angezeigt.
- Team 4 wird als **Team Blau** bezeichnet; die drei bisherigen Teamnamen bleiben erhalten.
- Bei vier Mannschaften werden die Ergebniskarten auf größeren Bildschirmen zweispaltig und auf Mobilgeräten einspaltig dargestellt.
- Ausgangsbasis ist V1.215; die Auswahl der Trainingsgruppen bleibt unverändert.
- Sichtbare Versionsanzeige und Service-Worker-Cache auf **V1.216** aktualisiert.

## V1.215

- Neues Auswärtspunktspiel vom **24.10.2026** in die Spielhistorie aufgenommen.
- **SV Odelzhausen U11 – SpVgg Erdweg U11**, Ergebnis **5:0** aus Sicht der in der Anzeige zuerst genannten Heimmannschaft (Niederlage aus Sicht der SpVgg Erdweg U11).
- Sichtbare Versionsanzeige und Service-Worker-Cache auf **V1.215** aktualisiert.

## V1.214

- Ligatabelle anhand des bereitgestellten BFV-Screenshots vom **21.10.2026** aktualisiert.
- Alle zehn Mannschaften mit den aktuellen Werten nach fünf Spielen übernommen: Siege/Unentschieden/Niederlagen, Tore, Tordifferenz und Punkte.
- Die Tabellenspalten wurden kompakt an die BFV-Darstellung angepasst; G-U-V wird in einer gemeinsamen Spalte angezeigt.
- Die **SpVgg Erdweg U11 steht auf Platz 3** mit **12 Punkten** und einem Torverhältnis von **24:17**.
- Sichtbare Versionsanzeige und Service-Worker-Cache auf **V1.214** aktualisiert.

## V1.213

- Neues Punktspiel vom **18.10.2026** in die Spielhistorie aufgenommen.
- Heimspiel: **SpVgg Erdweg U11 – [SG] Niederroth/Arnbach U11**, Ergebnis **8:3**.
- Ausgangsbasis bleibt V1.212; die zwischenzeitliche Testspiel-Kachel ist nicht enthalten.
- Sichtbare Versionsanzeige und Service-Worker-Cache auf **V1.213** aktualisiert.

## V1.212

- Spielgruppen: Eine mögliche Aushilfe wird bereits während der Teamverteilung berücksichtigt.
- Bei unterbesetzten Mannschaften wird die erwartete Stärke einer Aushilfe schon bei der Zusammenstellung eingerechnet, damit das kleinere Team nicht mit zu starken Spielern besetzt wird und anschließend durch die Aushilfe deutlich zu stark wird.
- Die Teamaufteilung wird zusätzlich anhand der tatsächlichen vorgeschlagenen Aushilfen bewertet; die Stärken in der Ergebnisanzeige und bei der Optimierung verwenden dieselbe Aushilfsberechnung.
- Bei 2 Mannschaften bleibt die Aushilfe deaktiviert; die Torhüter werden weiterhin separat behandelt.
- Sichtbare Versionsanzeige und Service-Worker-Cache auf **V1.212** aktualisiert.

## V1.211

- Spielgruppen: Torhüter werden nicht mehr automatisch über zwei fest hinterlegte Maximilian-Spieler bestimmt.
- Jeder anwesende Spieler kann mit der zusätzlichen Auswahl **„TW“** als Torhüter markiert werden.
- Markiert man einen Spieler als Torwart, wird er automatisch auch als anwesend ausgewählt; wird er abgewählt, wird seine Torwartmarkierung entfernt.
- Nur ausgewählte Torhüter werden getrennt von den Feldspielern angezeigt und bei der Teamaufteilung nicht als Feldspieler berücksichtigt.
- Versionsanzeige und Service-Worker-Cache auf **V1.211** aktualisiert.

## V1.210

- Ligatabelle anhand des bereitgestellten BFV-Screenshots vom **11.10.2026** aktualisiert.
- Nach vier Spielen steht die **SpVgg Erdweg U11 auf Platz 4** mit **9 Punkten** und einem Torverhältnis von **16:14**.
- Alle zehn Mannschaften, Spiele, Ergebnisse, Tordifferenzen und Punkte wurden übernommen.
- Sichtbare Versionsanzeige und Service-Worker-Cache auf **V1.210** aktualisiert.

## V1.209

- Neues Punktspiel vom **11.10.2026** in die Spielhistorie aufgenommen.
- Auswärts: **(SG) Vierkirchen/Petershausen U11 – SpVgg Erdweg U11**, Ergebnis **3:0**.
- Versionsanzeige und Service-Worker-Cache auf **V1.209** aktualisiert.

## V1.208

- Spielgruppen: Bei **2 Mannschaften** werden keine „Mögliche Aushilfe“-Empfehlungen mehr angezeigt.
- Eine Aushilfe zwischen anderen Mannschaften bleibt bei **3 Mannschaften** möglich, wenn eine Mannschaft unterbesetzt ist und die Aushilfe aus einer Mannschaft kommt, die gerade nicht spielt.
- Versionsanzeige und Service Worker auf **V1.208** aktualisiert.

## V1.207

- **Johannes Wiedmuth** vollständig aus dem U11-Coach entfernt.
- Der Spieler ist nicht mehr als Fallback-/Standardspieler in der PWA hinterlegt.
- Die seitenspezifische Zuordnung für Johannes Wiedmuth wurde ebenfalls entfernt.
- `Spielerwerte.xlsx` wird nicht verändert; die Spielerliste wird vom Nutzer separat angepasst.
- Sichtbare Versionsanzeige und Service Worker auf **V1.207** aktualisiert.

## V1.206

- Spielgruppen: Die Auswahl mit 2 Mannschaften benötigt nicht mehr zwingend 12 Feldspieler.
- Bei weniger als 12 ausgewählten Feldspielern wird trotzdem eine möglichst gleich große und ausgeglichene Aufteilung erstellt.
- 6 Spieler pro Mannschaft bleiben die Zielgröße; bei Unterbesetzung sind auch weniger als 6 Spieler pro Mannschaft möglich.
- Die Auswahlbezeichnung wurde entsprechend auf „bis zu 6 Spieler je Mannschaft“ angepasst.

## V1.205

- Trainingsgruppen-Stärkeberechnung angepasst.
- Beste Feldpositionswertung aus Abwehr, Mittelfeld und Sturm wird jetzt mit **5 statt 10** gewichtet.
- Ausdauer wird jetzt mit **1 statt 0,8** gewichtet.
- Alle übrigen Gewichtungen bleiben unverändert.

## V1.204

- Versionsanzeige im Footer der PWA auf **V1.204** aktualisiert.
- Vorher wurde im Footer fälschlicherweise noch **V1.202** angezeigt.

## V1.203

- Fehlerhafte 404-Anfragen auf `u11-coach-icon-192.png` und `u11-coach-icon-512.png` entfernt.
- Favicon und Apple-Touch-Icon verwenden jetzt die vorhandene Datei `bilder/u11-coach-logo-header.png`.
- `manifest.webmanifest` auf die vorhandene Logo-Datei umgestellt.
- Nicht vorhandene Icon-Dateien aus dem Service-Worker-App-Shell entfernt.
- Service-Worker-Cache auf V1.203 aktualisiert.

## V1.202

- Spieltags-Checkliste um **Kapitänsbinde** und **Schlachtruf** ergänzt.
- Sichtbare Versionsanzeige und Service Worker auf **V1.202** aktualisiert.

## V1.201

- Ligatabelle anhand des neuen BFV-Screenshots vom **04.10.2026** aktualisiert.
- Aktueller Stand: **SpVgg Erdweg U11 auf Platz 2 mit 16:11 Toren, +5 und 9 Punkten**.
- Das Datum unter der Tabelle auf **04.10.2026** angepasst.
- Sichtbare Versionsanzeige und Service Worker auf **V1.201** aktualisiert.

## V1.200

- Neues Punktspiel in die Spielhistorie aufgenommen: **04.10.2026, SpVgg Erdweg U11 – [SG] Amperland U11 3, 5:4**.
- Das Spiel wird als **Heimspiel** und **Punktspiel** geführt.
- Sichtbare Versionsanzeige und Service Worker auf **V1.200** aktualisiert.

## V1.199

- Fehler bei der Filterung des Spielerkaders korrigiert.
- Das Excel-Blatt **„Spielerkader“** ist jetzt die strikte Quelle: Nur Spieler mit **„Ja“** werden auf der Seite „Spielerkader“ angezeigt.
- Spieler mit **„Nein“** oder ohne Eintrag werden auf dieser Seite ausgeblendet.
- Während des Excel-Ladevorgangs wird kein alter, fest hinterlegter Spielerkader mehr angezeigt.
- Service Worker und Versionsanzeige auf **V1.199** aktualisiert.

## V1.198

- Neues Excel-Blatt **„Spielerkader“** als zentrale Steuerung für die Sichtbarkeit im Spielerkader ergänzt.
- `Spielerkader = Ja` → Spieler wird in der Spielerkader-Seite angezeigt.
- `Spielerkader = Nein` → Spieler wird auf der Spielerkader-Seite ausgeblendet.
- Die Filterung gilt für Kaderspieler und Ersatzspieler; die übrigen Trainings-/Spielgruppen-Funktionen bleiben unverändert.
- `Spielerwerte.xlsx` um das Blatt **„Spielerkader“** ergänzt.
- Sichtbare Versionsanzeige und Service Worker auf **V1.198** aktualisiert.

## V1.197

- Reihenfolge der Kacheln auf der **Spieltag**-Seite angepasst: **Aufstellung → Wechselplanung → Spieltags-Checkliste → Aufwärmen**.
- Reihenfolge der Kacheln auf der **Training**-Seite angepasst: **Trainingseinheiten → Trainingsgruppen → Spielgruppen → Aufwärmen**.
- Sichtbare Versionsanzeige und Service Worker auf **V1.197** aktualisiert.

## V1.196

- Die Kachel **„Trainingsnotizen“** aus dem Trainingsbereich entfernt.
- Die zugehörige Seite sowie die ausschließlich dafür verwendete Notiz-/LocalStorage-Logik entfernt.
- Die übrigen Trainingsfunktionen bleiben unverändert.
- Sichtbare Versionsanzeige und Service Worker auf **V1.196** aktualisiert.

## V1.195

- Die Kachel **„Wechsel-Assistent“** unter **Spieltag** entfernt.
- Die zugehörige Seite und die ausschließlich dafür benötigte Assistenten-Logik entfernt.
- Die manuelle Spieler-Auswahl bzw. der Platztausch im **Spielfeld** bleibt erhalten.
- Sichtbare Versionsanzeige und Service Worker auf **V1.195** aktualisiert.

## V1.194

- Seitenpräferenzen der Spieler angepasst: **Emin rechts**, **Lukas Bühling links**.
- Die automatische Aufstellungsbewertung berücksichtigt diese neue Seitenzuordnung auch in der Formation **2-3-1**.
- Sichtbare Versionsanzeige und Service Worker auf V1.194 aktualisiert.

## V1.193

- Auf der Seite **Wechselplanung** den Hinweistext unter jedem Spielfeld entfernt.
- Den Beschreibungstext oberhalb der vier Spielfelder entfernt.
- Service Worker und Versionsanzeige auf V1.193 aktualisiert.

## V1.192

- Wechselplanung erweitert: Änderungen im 1. Viertel werden automatisch auf das 2., 3. und 4. Viertel übernommen.
- Änderungen im 2. Viertel werden automatisch auf das 3. und 4. Viertel übernommen.
- Änderungen im 3. Viertel werden automatisch auf das 4. Viertel übernommen.
- Beim erneuten Übernehmen der Aufstellung für das 1. Viertel werden alle vier Viertel zunächst mit dieser Aufstellung vorbelegt.
- Auch das Leeren einer Position wird auf die nachfolgenden Viertel übernommen.
- Service Worker und Versionsanzeige auf V1.192 aktualisiert.

## V1.191

- Neue Kachel **„Wechselplanung“** unter **Spieltag** ergänzt.
- Neue Seite mit **4 eigenen Spielfeldern** für das 1. bis 4. Viertel ergänzt.
- Das **1. Viertel übernimmt beim ersten Öffnen automatisch die aktuelle Aufstellung** aus der Aufstellungsseite.
- Alle vier Spielfelder können per Antippen der Positionen manuell mit Spielern besetzt, geändert und zwischen Feldspielern getauscht werden.
- Die Wechselplanung wird lokal auf dem Gerät gespeichert.
- Das 1. Viertel kann jederzeit erneut aus der aktuellen Aufstellung übernommen werden; die komplette Planung kann zurückgesetzt werden.
- Service Worker und Versionshistorie auf **V1.191** aktualisiert.

## V1.190

- Die Übung **3.2 – Torschuss nach Dribbling** aus Station 3 entfernt.
- Der zugehörige aktive Diagramm- und Materialeintrag wurde ebenfalls entfernt.
- Sichtbare Versionsanzeige und Service Worker auf **V1.190** aktualisiert.

## V1.189

- Spielhistorie auf kleinen Bildschirmen angepasst: Das Ergebnis wird unterhalb der Mannschaftsnamen angezeigt.
- Lange Mannschaftsnamen können jetzt vollständig umbrechen, ohne dass das Ergebnis außerhalb der Karte liegt.
- Sichtbare Versionsanzeige und Service Worker auf **V1.189** aktualisiert.

## V1.188

- Hinweis unter der Ligatabelle auf den neuen BFV-Screenshot vom **27.09.2026** aktualisiert.
- Das Datum des Tabellenstands wird künftig bei einer neuen BFV-Screenshot-Aktualisierung mit der jeweiligen Aktualisierung angepasst.
- Sichtbare Versionsanzeige und Service Worker auf **V1.188** aktualisiert.

## V1.187

- Neues Punktspiel vom **27.09.2026** gegen **[SG] Tandern/Hilgertshausen/Pipinsried U11** ergänzt.
- Heimspiel: **SpVgg Erdweg U11 – [SG] Tandern/Hilgertshausen/Pipinsried U11**.
- Ergebnis: **5:2** für SpVgg Erdweg U11.
- Spielart: **Punktspiel**.
- Sichtbare Versionsanzeige und Service Worker auf **V1.187** aktualisiert.

## V1.186

- Ligatabelle anhand des vom Trainer bereitgestellten neuen BFV-Screenshots vom 27.09.2026 aktualisiert.
- Alle Mannschaften stehen jetzt mit **2 Spielen** und den neuen Spielständen, Tordifferenzen und Punkten in der Tabelle.
- Reihenfolge aktualisiert: SV Haimhausen U11, SV Sulzemoos U11, SpVgg Erdweg U11, SV Lohhof U11 3, [SG] Vierkirchen/Petershausen U11, VfL Egenburg U11, [SG] Niederroth/Arnbach U11, [SG] Tandern/Hilgertshausen/Pipinsried U11, SV Odelzhausen U11, [SG] Amperland U11 3.
- Sichtbare Versionsanzeige und Service Worker auf **V1.186** aktualisiert.

## V1.185

- Die Meldung **„Wechsel übernommen: …“** unter dem Spielfeld wird nach einem Spielerwechsel entfernt.
- Die manuelle Wechsel- und Platztauschfunktion bleibt unverändert.
- Sichtbare Versionsanzeige und Service Worker auf **V1.185** aktualisiert.

## V1.184

- Die Punkte **Trainingsvorlage** und **Trainingshistorie** aus dem Trainingsbereich vollständig entfernt.
- Die zugehörigen Seiten, Verlinkungen und Speicherfunktionen entfernt.
- Die normale Trainingsauswahl mit Trainingseinheiten, Aufwärmen, Trainingsgruppen, Spielgruppen und Trainingsnotizen bleibt bestehen.
- Sichtbare Versionsanzeige und Service Worker auf **V1.184** aktualisiert.

## V1.183

- Die Übungen **2.2 – Rückenpass** und **2.4 – Schattenflucht** aus Station 2 entfernt.
- Die zugehörigen aktiven Diagramm- und Materialeinträge wurden ebenfalls entfernt.
- Sichtbare Versionsanzeige und Service Worker auf **V1.183** aktualisiert.

## V1.182

- Text von **2.10 – Warmup Passing Drill** an den tatsächlichen Übungsablauf angepasst.
- Aufbau: 3 Spieler; ein Spieler im Zentrum des Vierecks, zwei Anspielspieler davor und dahinter.
- Der Spieler im Zentrum wird angespielt, passt zurück, läuft nach links heraus, erhält einen weiteren Pass, spielt zum anderen Anspielspieler und kehrt anschließend in die Mitte zurück.
- Sichtbare Versionsanzeige und Service Worker auf **V1.182** aktualisiert.

## V1.181

- Neue Übung **2.10 – Warmup Passing Drill** in Station 2 ergänzt.
- Instagram-Quelle zum Trainingsvideo hinterlegt.
- Das bereitgestellte Bild als `bilder/2.10-warmup-passing-drill.png` aufgenommen.
- Material für 2.10: mehrere Bälle und mehrere Hütchen.
- Sichtbare Versionsanzeige und Service Worker auf **V1.181** aktualisiert.

## V1.180

- Manuelle Aufstellungsänderung im **Spieltag → Anwesende Spieler & Positionen** erweitert.
- Beim Anklicken eines Spielers im Spielfeld können jetzt auch **andere Feldspieler** ausgewählt werden.
- Wählt man einen anderen Feldspieler, werden die beiden **Positionen direkt getauscht**.
- Auswechselspieler können weiterhin ausgewählt werden und ersetzen den angeklickten Spieler auf dessen Position.
- Die Bankanzeige, das Spielfeld und der Wechsel-Assistent werden nach beiden Arten der Änderung aktualisiert.

## V1.179

- Im **Spieltag → Anwesende Spieler & Positionen** können Spieler nach der automatischen Aufstellung jetzt direkt im **Spielfeld angeklickt und manuell ausgetauscht** werden.
- Beim Anklicken eines Spielers werden die aktuell verfügbaren Auswechselspieler angezeigt.
- Der ausgewählte Auswechselspieler übernimmt exakt die angeklickte Position. Die automatische Aufstellung bleibt ansonsten unverändert.
- Die Bankanzeige und der Wechsel-Assistent werden nach einem manuellen Tausch automatisch aktualisiert.
- Sichtbare Versionsanzeige und Service Worker auf **V1.179** aktualisiert.

## V1.178

- Die beiden Bilder für Station 4 „Sondertraining“ wurden in die GitHub-Release-Dateien aufgenommen, damit sie zusammen mit den geänderten Dateien hochgeladen werden können.
- `bilder/station-4-wahrnehmen.png` gehört zu **4.1 – Wahrnehmen · Verarbeiten · Umsetzen**.
- `bilder/station-4-ballannahme-hohes-tempo.png` gehört zu **4.2 – Ballannahme unter hohem Tempo**.
- Sichtbare Versionsanzeige und Service Worker auf **V1.178** aktualisiert.

## V1.177

- Station 4 „Sondertraining“: Die beiden Übungen wurden nummeriert.
- **4.1 – Wahrnehmen · Verarbeiten · Umsetzen**
- **4.2 – Ballannahme unter hohem Tempo**
- Sichtbare Versionsanzeige und Service Worker auf **V1.177** aktualisiert.

## V1.176

- Station 4 „Sondertraining“: Bild für **„Wahrnehmen · Verarbeiten · Umsetzen“** ergänzt.
- Station 4 „Sondertraining“: Bild für **„Ballannahme unter hohem Tempo“** ergänzt.
- Beide Bilder werden direkt in der jeweiligen Detailansicht der Übung angezeigt.
- Neue Bilddateien: `bilder/station-4-wahrnehmen.png` und `bilder/station-4-ballannahme-hohes-tempo.png`.
- Sichtbare Versionsanzeige und Service Worker auf **V1.176** aktualisiert.

## V1.175

- Station 4 „Sondertraining“ um eine zweite Übung ergänzt: **„Ballannahme unter hohem Tempo“**.
- Schwerpunkt: erster Kontakt unter hohem Tempo, dynamische Bewegungen, Richtungswechsel, Koordination, Reaktionsfähigkeit und Handlungsschnelligkeit.
- Die neue Übung ist für **1 Spieler** ausgelegt und ergänzt die bestehende Station-4-Übung.
- Material: **Mehrere Bälle und Hütchen**.
- Sichtbare Versionsanzeige und Service Worker auf **V1.175** aktualisiert.

## V1.174

- Neue optionale **Station 4 „Sondertraining“** für genau **1 Spieler** ergänzt.
- Übung **„Wahrnehmen · Verarbeiten · Umsetzen“** nach dem vom Nutzer bereitgestellten Instagram-Reel eingebunden.
- Schwerpunkt: Wahrnehmung, Ballverarbeitung sowie Lösungen mit 1, 2 oder 3 Kontakten und Aktionen nach rechts/links.
- Material: **4 Hütchen und 1 Ball**.
- Station 4 bleibt unabhängig von der normalen Auswahl mit 2 oder 3 Stationen und wird nicht in die reguläre Gruppeneinteilung einbezogen.
- Sichtbare Versionsanzeige und Service Worker auf **V1.174** aktualisiert.

## V1.173

- Station 1 „Parcours“: Die Dauerangabe wurde von **3 x 5 Runden. Ca. 10 Min** auf **4 x 5 Runden. Ca. 10 Min** geändert.
- Sichtbare Versionsanzeige und Service Worker auf **V1.173** aktualisiert.

## V1.172

- Station 3: Für **3.7 – 1 gegen 1 – Torschuss & Umschalten** die benötigten Materialien ergänzt: **3 Dummys**.
- Sichtbare Versionsanzeige und Service Worker auf **V1.172** aktualisiert.

## V1.171

- Spielgruppen: Bei **2 Mannschaften** werden jetzt jeweils **6 Spieler auf dem Feld** eingeplant.
- Weitere anwesende Spieler werden als **Auswechselspieler** dem Team zugeordnet.
- Die Teamaufteilung berücksichtigt neben der Spielstärke nun auch eine **möglichst gleiche Mannschaftsgröße**; die Teamgrößen unterscheiden sich höchstens um einen Spieler.
- Die Spielgruppen-Auswahl zeigt für 2 Mannschaften jetzt **6 Spieler je Mannschaft** an.
- Sichtbare Versionsanzeige und Service Worker auf **V1.171** aktualisiert.

## V1.170

- Trainingsgruppen: Die Gruppennamen zeigen nur noch **Gruppe 1**, **Gruppe 2** und **Gruppe 3**. Die Zusätze **Stärkste**, **Mittel** und **Schwächste** wurden entfernt.
- Sichtbare Versionsanzeige und Service Worker auf **V1.170** aktualisiert.

## V1.169

- Station 2: Für **2.9 – Passing Drill** die benötigten Materialien ergänzt: **Mehrere Bälle** und **4 Hütchen**.
- Sichtbare Versionsanzeige und Service Worker auf **V1.169** aktualisiert.

## V1.168

- Station 2: **2.8 – Reaction Chase Game** aus der aktiven Übungsliste entfernt.
- Das zugehörige Bild wird nicht mehr als aktives Übungsbild geladen.
- Sichtbare Versionsanzeige und Service Worker auf **V1.168** aktualisiert.

## V1.167

- Station 2: Für **2.9 – Passing Drill** die vom Nutzer bereitgestellte Grafik als Übungsbild ergänzt.
- Neue Datei: `bilder/2.9-passing-drill.png`.

## V1.166

- Station 2: neue Übung **2.9 – Passing Drill** ergänzt.
- Quelle: Instagram-Reel `https://www.instagram.com/reels/Ddgu7xbM0VP/`.
- Ablauf nach dem bereitgestellten Video ergänzt: Dribbling zur Mitte, Richtungswechsel, Pass zur seitlichen Anspielstation, anschließende Bewegung auf die Seite und Weiterpass zur gegenüberliegenden Gruppe.
- Die dokumentierte Übung **2.8 – Reaction Chase Game** wieder in die aktive Station-2-Liste aufgenommen.

## V1.165

- Station 1 „Parcours“: Daueranzeige auf „3 x 5 Runden. Ca. 10 Min“ geändert.

## V1.164
- Bilder für Station 2.5 und 2.7 auf direkte Raw-GitHub-Pfade umgestellt.
- Versionsparameter ergänzt, damit alte Browser-/404-Caches die neuen Bilder nicht verdecken.

## V1.162

- Aufwärmenseite: Der komplette Merksatz wurde entfernt.

## V1.161

- Station 2, Übung 2.7 „Warmup Drill“: Material ergänzt auf 3 Bälle und 6 Hütchen.

## V1.159
- Neue Grafik für „2.5 – Ballannahme am Hütchen“ übernommen.
- Die bisherige Grafik dieser Übung wird nicht mehr verwendet.

## V1.158

- Station 2: neue Übung **2.7 – Warmup Drill** ergänzt.
- Aufbau: 2 Spieler stehen sich gegenüber, 1 Ball.
- Ein Spieler passt zum anderen und läuft anschließend um den Mitspieler herum.
- Ziel: Passspiel, Bewegung ohne Ball und sofortiges Nachlaufen verbinden.

## V1.157
- Bei „2.6 – Passdreieck mit Nachlaufen“ die bisherige interne Grafik vollständig entfernt.
- Ausschließlich die vom Nutzer bereitgestellte Grafik `bilder/2.6-passdreieck-mit-nachlaufen.png` wird verwendet.

## V1.156
- Station 2 um die neue Übung **2.6 – Passdreieck mit Nachlaufen** erweitert.
- Aufbau: Viereck mit 5 Spielern. Der Ball wird im Viereck nach vorne gespielt und der Spieler läuft seinem Pass hinterher.
- Material ergänzt: **1 Ball** und **4 Hütchen**.
- Quelle zum bereitgestellten Facebook-Reel hinterlegt.

## V1.155
- Liga-Tabelle auf den vom Trainer bereitgestellten BFV-Screenshot vom 20.09.2026 aktualisiert.
- Platzierungen, Spiele, G-U-V, Tore, Tordifferenz und Punkte an den neuen Tabellenstand angepasst.

## V1.154
- Bei „2.5 – Ballannahme am Hütchen“ die Materialangabe ergänzt: **mehrere Bälle** und **6 Hütchen**.

## V1.153
- Bei „2.5 – Ballannahme am Hütchen“ die alte interne SVG-Grafik vollständig entfernt.
- Es wird für diese Übung ausschließlich die vom Nutzer bereitgestellte Skizze aus `bilder/2.5-ballannahme-am-huetchen.png` angezeigt.

## V1.151
- Bei „2.5 – Ballannahme am Hütchen“ die bisherige Grafik durch die vom Nutzer bereitgestellte Aufbau-Skizze ersetzt.
- Die neue Grafik wird aus `bilder/2.5-ballannahme-am-huetchen.png` geladen und im gleichen Stil wie die übrigen Trainingsbilder angezeigt.

## V1.150
- Station 2 „Pass- und Ballübung“ um die Übung **„Ballannahme am Hütchen“** erweitert.
- Aufbau: 2 Spieler stehen sich gegenüber, vor jedem Spieler ein Hütchen.
- Ablauf: Ballannahme mit einem Fuß, erster Kontakt am Hütchen vorbei, Rückpass mit dem anderen Fuß; anschließend Fußwechsel.

## V1.148

- Liga-Tabelle auf den aktuellen BFV-Stand vom 19.09.2026 aktualisiert.
- Neue Platzierungen, Spiele, G-U-V, Tore, Tordifferenz und Punkte übernommen.
- Mannschaftsnamen an den aktuellen Tabellenstand angepasst.

## V1.147

- Spielhistorie kompakter gestaltet.
- Neben dem Datum wird nur noch die Spielart (**Testspiel** oder **Punktspiel**) angezeigt.
- Angaben zu **Heim/Auswärts** sowie **Sieg/Niederlage/Unentschieden** werden aus der sichtbaren Historie entfernt.
- Gegnerpaarung und Spielstand bleiben erhalten.

## V1.146

- Neues Spiel in der Spielhistorie ergänzt: **19.09.2026 – Lohhof U11 3 – SpVgg Erdweg U11**.
- Ergebnis: **5:6**, Sieg für SpVgg Erdweg U11.
- Spielart: **Punktspiel**.

## V1.145
- Aufwärmseite kann von Training und Spieltag aus geöffnet werden.
- Zurück von der Aufwärmseite führt jetzt zum Ausgangsbereich zurück: von Training zu „Training“, von Spieltag zu „Spieltag“.


## V1.143

- Auf der **Spieltag**-Seite eine zusätzliche Kachel **„Aufwärmen“** ergänzt.
- Die Kachel öffnet direkt die bereits vorhandene Seite „Aufwärmen“ mit Aufwärm- und Dehnübungen.
- Die bestehende Aufwärmseite selbst bleibt unverändert.

## V1.142

- Auf der **Aufwärmenseite** wurde unter den bisherigen Aufwärmübungen eine eigene Kachel **„Dehnübungen“** ergänzt.
- Enthalten sind fünf Dehn-/Lockerungsübungen: Oberschenkeldehnung, Hände an die Füße mit gestreckten Beinen, Innenschenkel im seitlichen Ausfallschritt, Ausfallschritt und Fußkreisen.
- Jede Übung ist mit einer Halte-/Ausführungszeit von mindestens 10 Sekunden gekennzeichnet.
- Die bisherige Aufwärmkachel bleibt unverändert.

## V1.141

- Trikotnummern werden in **„Anwesende Spieler & Positionen“** zuverlässig angezeigt.
- Die Zuordnung erfolgt über interne Spielernamen und deren Anzeigevarianten, damit auch gekürzte Namen wie „Lukas B.“ korrekt mit der Excel-Trikotnummer verknüpft werden.
- Sonderfälle mit abweichenden Namen wie **Kenny → Kenan** werden ebenfalls berücksichtigt.

## V1.140

- Station 2 heißt jetzt **Pass- und Ballübung**.
- Alle bisherigen Station-2-Übungen und die Zufallsauswahl wurden vorerst entfernt.
- Station 1 „Parcours“ und Station 3 „Fußballübung“ bleiben unverändert.
- Trainingsvorlagen und Trainingshistorie verwenden Station 2 jetzt fest als „Pass- und Ballübung“.

## V1.139

- Trikotnummern werden auf der **Spieltag-/Spielerkader-Auswahlliste** direkt hinter dem Spielernamen angezeigt.
- Die Trikotnummern werden weiterhin ausschließlich aus dem Excel-Blatt `Trikotnummern` geladen; dadurch werden Änderungen wie **Daniel (14)** und **Kristof (8)** nach dem Excel-Laden automatisch übernommen.
- Die Trikotnummern werden vor dem ersten Rendern initialisiert, damit die Anzeige auch beim ersten Seitenaufbau ohne JavaScript-Fehler funktioniert.

## V1.138

- Im **Spieltag** werden die Positionsangaben unter den Spielernamen entfernt, damit die Spielerauswahl kompakter dargestellt wird.
- In der **Aufstellung** werden die Positionskürzel unter den Spielernamen auf dem Spielfeld entfernt.
- Die offenen Trikotnummern werden wieder aus allen freien Nummern **1–15** berechnet; die Nummern 6 und 10 werden nicht mehr künstlich ausgeschlossen.
- Logo bleibt unter `./bilder/u11-coach-logo-header.png` eingebunden; Cachebuster auf V1.138 aktualisiert.

## V1.137

- Spielhistorie verwendet für das Spiel vom **17.09.2026** den offiziellen Gegnernamen **(SG) Niederroth/Arnbach U11**.
- Anzeige der Begegnung: **(SG) Niederroth/Arnbach U11 - SpVgg Erdweg U11** für das Auswärtsspiel.
- Logo links oben wird weiterhin über `./bilder/u11-coach-logo-header.png` geladen; der Bild-Cachebuster wurde auf V1.137 aktualisiert.

## V1.136

- Spielhistorie verwendet die korrekten BFV-Mannschaftsnamen.
- Das Spiel vom 17.09.2026 wird als **(SG) Niederroth/Arnbach U11 - SpVgg Erdweg U11** angezeigt.
- Heimspiele werden als **SpVgg Erdweg U11 - Gegner**, Auswärtsspiele als **Gegner - SpVgg Erdweg U11** dargestellt.

## V1.135

- **Spielhistorie:** Gegner werden immer mit `SpVgg` angezeigt.
- Heimspiele werden als **Erdweg - SpVgg Gegner** dargestellt.
- Auswärtsspiele werden als **SpVgg Gegner - Erdweg** dargestellt.

## V1.133

- Spielhistorie: Spiele werden je nach Ergebnis farblich hinterlegt: **grün bei Sieg**, **rot bei Niederlage** und **gelb bei Unentschieden**.

## V1.132

- Logo links oben im Header zusätzlich als Datei `u11-coach-logo-header.png` in die Release-Dateien aufgenommen, damit es beim GitHub-Upload sicher vorhanden ist.
- In der **Spielhistorie** wird nun auch die **Spielart** angezeigt.
- Das Spiel vom **17.09.2026 gegen Arnbach/Niederroth** ist als **Testspiel** gekennzeichnet.

## V1.131

- Neue Startseiten-Kachel **„Spielhistorie“** direkt vor „Timer & Stoppuhr“ ergänzt.
- Neue Seite „Spielhistorie“ zur Anzeige der bisher eingetragenen Spiele mit Datum, Heim-/Auswärtsstatus und Ergebnis.
- Das Auswärtsspiel vom **17.09.2026 gegen Arnbach/Niederroth** wurde mit **4:6** (Sieg für SpVgg Erdweg U11) eingetragen.

## V1.130

- Linkes U11-Coach-Logo im Kopfbereich als eigenständige transparente Header-Grafik eingebunden.
- Das Logo wird im Header größer und passend skaliert dargestellt, damit es nicht wie ein kleines App-Icon wirkt.
- Favicon und App-Icons bleiben unverändert.

## V1.129

- Neues U11-Coach-Logo links oben in der App verwendet.
- Neues U11-Coach-Logo als Favicon und als App-Symbol für die Installation auf Mobilgeräten verwendet.
- Transparente Logo-Version als `u11-coach-icon-192.png` und `u11-coach-icon-512.png` eingebunden.

## V1.129

- Neues U11-Coach-Logo links oben in der App.
- Neues Logo als Favicon und als App-Icon für die Installation auf dem Smartphone.
- Neue App-Icons `u11-coach-icon-192.png` und `u11-coach-icon-512.png`.
- Manifest auf die neuen Icons aktualisiert.

## V1.125
- Spielerwerte.xlsx um das Tabellenblatt „Trikotnummern“ ergänzt und in der App als Quelle für Trikotnummern eingebunden.

## V1.124

- Neue Excel-Seite **„Trikotnummern“** als zentrale Quelle für die Trikotnummern ergänzt.
- Die App liest die Trikotnummern aus `Spielerwerte.xlsx` und zeigt sie im Spielerkader in Klammern hinter dem Namen an.
- Maximilian Rohbeck bleibt damit als **(1 / 9)** hinterlegt; Noah als **(13)**.
- Die bisher fest im HTML hinterlegten Trikotnummern wurden entfernt.

## V1.121

### V1.122
- Spielerlisten werden in allen nicht-taktischen Listen alphabetisch nach Spielernamen sortiert.
- Spielerkader und Ersatzspieler sind alphabetisch angeordnet.
- Trainings-/Spieler-Auswahllisten und angezeigte Gruppen-/Bank-/Spielzeitlisten werden alphabetisch dargestellt.

- Neue Kachel „Aufwärmen“ auf der Training-Übersichtsseite ergänzt.
- Die Kachel steht als zweite Option nach „Trainingseinheiten“ und vor „Trainingsgruppen“.
- Die Aufwärmseite enthält die festgelegte 5-Übungen-Routine mit Merksatz.

# U11 Coach -- Versionshistorie

## V1.119

- In den „Trainingsgruppen“ ausgewählte Kinder werden beim ersten Öffnen der „Spielgruppen“ automatisch vorausgewählt.
- Die Vorauswahl wird nur einmal übernommen; danach können die Auswahlen in „Trainingsgruppen“ und „Spielgruppen“ unabhängig voneinander geändert werden.

## V1.118

- Trainingseinheiten, Station 1 „Parcours“: zweites Bild ergänzt.
- Die beiden Parcours-Bilder werden jetzt als horizontal wischbare Bildergalerie angezeigt.
- Das neue Foto des aufgebauten Parcours wurde als `bilder/u11-parcours-foto.jpg` ergänzt.
- Service Worker und Versionsanzeigen auf V1.118 aktualisiert.


## V1.117

- Spielerkader auf genau **10 feste Kaderplätze** angepasst.
- Trainerkinder **Bastian, Maximilian Rohbeck und Lucas Stegmair** bleiben immer im Kader.
- Aktueller Spielerkader: Bastian, Maximilian Rohbeck, Lucas Stegmair, Emin, Frederik, Maximilian Mätzig, Ludwig, Lukas Bühling, Lukas Kreitmair und Noah.
- Die übrigen sechs Spieler werden separat unter **Ersatz (6)** angezeigt: Daniel, Kristof, Kenan, Maxim, Johannes Suppmair und Ali.
- Hinweis auf der Startseite des Spielerkaders: **10 Spieler im Kader und 6 Ersatzspieler**.

## V1.115

- Trainingseinheiten-Seite: Überschrift von **Training – 3 Stationen** auf **Trainingseinheiten – 3 Stationen** geändert.
- Die Bezeichnungen **Einheit 1/2/3** wurden auf der Trainingseinheiten-Seite durch **Station 1/2/3** ersetzt.
- Auch Trainingsvorlage, Trainingsaufbau und Auswahl-/Hinweistexte verwenden jetzt **Station** statt **Einheit**.


## V1.114

- Spielerkader: Trikotnummern stehen jetzt in Klammern direkt hinter dem Spielernamen.
- Beispiel: **Bastian (7)** und **Maximilian Rohbeck (1 / 9)**.
- Noah wird als **Noah (9)** angezeigt.


Diese Datei dient als Referenz für die bisher bekannten Änderungen am
U11 Coach.

## V1.113

- Spielerkader: Trikotnummern werden direkt hinter dem Spielernamen angezeigt.
- Maximilian Rohbeck wird mit **1 / 9** angezeigt (Torwart / Feldspieler).
- Noah wird mit **9** angezeigt.
- Weitere aktuell festgelegte Trikotnummern: Bastian 7, Lucas Stegmair 15, Lukas Bühling 2, Emin 3, Maximilian Mätzig 4, Frederik 11, Lukas Kreitmair 12, Ludwig 5.
- Offene Nummern bleiben 6, 8, 10, 13 und 14; die 9 ist bei Rohbeck und Noah bewusst möglich.

**Hinweis:** Bei älteren Änderungen ist die exakte Versionsnummer
teilweise nicht eindeutig aus dem bisherigen Gespräch rekonstruierbar.
Diese Punkte sind ausdrücklich als „nicht eindeutig" markiert.

## Versionsnummerierung

### Alte Nummerierung V30.x

-   V30.40: Ausgangsversion vor dem Einbau des Reaction Chase Game.
-   V30.41: zunächst für die Erweiterung um Reaction Chase Game genannt.
-   V30.45: anschließend vom Nutzer als korrekte Versionsnummer für
    diesen Stand festgelegt.

### Neue Nummerierung V1.x

-   V1.0: Neustart der Versionsnummerierung.
-   Danach V1.001, V1.002, V1.003 usw.
-   Es wurde festgestellt, dass inklusive früherer Versionen bereits 64
    verschiedene Versionen erstellt wurden.
-   Daher sollte die nächste Version V1.065 sein.
-   Aktueller dokumentierter Stand: V1.117.
-   Nächste Version: offen.

## V30.40

Ausgangsversion für die spätere Erweiterung um das Reaction Chase Game.

## V30.41 / V30.45 -- Reaction Chase Game

### 2.8 -- Reaction Chase Game

Material: - 4 Hütchen - 1 Leibchen

Ablauf: 1. Zwei Spieler starten gleichzeitig und halten zunächst
gemeinsam das Leibchen. 2. Beide bewegen sich zunächst in Richtung des
Fängers. 3. Einer behält das Leibchen und wird zum Fluchtspieler. 4. Der
Fänger reagiert und versucht, ihn einzuholen und abzuschlagen. 5. Danach
werden die Rollen gewechselt. 6. Immer 3 Spieler sind gleichzeitig
aktiv; weitere Spieler warten und wechseln anschließend.

Das vom Nutzer bereitgestellte eigene Bild wurde verwendet; das
vorherige Bild wurde entfernt.

Quelle für 2.8:
`https://www.instagram.com/reel/DZntR50Oj69/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==`

Die Quelle soll als anklickbarer Link **„Instagram-Reel"** angezeigt
werden.

## 2.7 -- Beschleunigen & Abbremsen

Bild durch das vom Nutzer bereitgestellte Bild ersetzt.

Neuer Text:

### Aufbau

Hütchen markieren die Laufstrecke und die Wendepunkte. Die Übung wird
ohne Ball durchgeführt.

### Ablauf

1.  Aus der Startposition explosiv vorwärts beschleunigen.
2.  An der Markierung kontrolliert abbremsen.
3.  Rückwärts zur Ausgangsposition laufen.
4.  Erneut vorwärts beschleunigen zum nächsten Kegel.
5.  Das bis zum letzten Kegel wiederholen.
6.  Im Slalom zurück zur Startposition.

Spielerzahl: variabel; die Spieler starten nacheinander.

Exakte Version: nicht eindeutig dokumentiert.

## 3.5 -- Funino 3 gegen 3

Material: - 4 kleine Tore - mehrere Bälle

Umsetzung: **V1.085**

## 3.6 -- 1 gegen 1 -- Speed, Agility + Finish

Die Quelle wird unten als anklickbarer **„Instagram-Reel"** angezeigt.

Quelle:
`https://www.instagram.com/reel/DaSa9DQRLwl/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==`

Umsetzung der Quellenanzeige: **V1.084**

## 3.7 -- 1 gegen 1 -- Torschuss & Umschalten

### Bild

Das falsche Bild, bei dem beide Slaloms zum Tor liefen, wurde ersetzt.

Gewünschte Darstellung: - links: Slalom vom Tor weg - anschließend Lauf
zurück Richtung Tor - rechts: Slalom Richtung Tor - Spieler B verteidigt
nach dem Schuss gegen Spieler A

Das vom Nutzer bereitgestellte Bild wurde verwendet.

### Quelle

Die Quelle wird als anklickbarer **„Instagram-Reel"** angezeigt.

Quelle:
`https://www.instagram.com/reel/DcOao1ZoT17/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==`

Exakte Version der Bildkorrektur: nicht vollständig eindeutig
dokumentiert.

# Trainingsseite

## Trainingsvorlage

Eine Trainingsvorlage wurde als Funktion eingebaut.

Exakte Version: nicht eindeutig dokumentiert.

## Trainingsnotizen

Trainingsnotizen wurden eingebaut. Die Daten werden derzeit lokal
gespeichert.

Exakte Version: nicht eindeutig dokumentiert.

## Wechsel-Assistent

Ein Wechsel-Assistent wurde eingebaut.

Der Nutzer stellte klar, dass jeder Spieler beim Einwechseln
grundsätzlich für jede Position möglich sein soll. Die Meldung „Spieler
ist für die Position nicht passend hinterlegt" soll einen möglichen
Wechsel daher nicht verhindern.

Exakte Version: nicht eindeutig dokumentiert.

## Trainingsgruppen

Es soll möglich sein, **2 oder 3 Gruppen** zu bilden.

## Training mit 2 oder 3 Stationen

### 3 Stationen

1.  Station 1 -- Parcours
2.  Station 2 -- Kraft / Koordination
3.  Station 3 -- Fußballübung

### 2 Stationen

Für den Fall, dass nur ein Trainer da ist: 1. Station 1 -- Parcours 2.
Station 2 -- Fußballübung

Der Parcours bleibt immer Station 1. Die zweite Station wird aus den
bisherigen Fußballübungen der Station 3 ausgewählt.

### V1.081

-   Auswahl zwischen 2 und 3 Stationen.
-   Im 2-Stationen-Modus entfällt Kraft/Koordination.
-   Fußballübung aus der bisherigen Station-3-Auswahl wird zur zweiten
    Station.
-   Trainingshistorie für 2 Stationen vorbereitet.

### V1.082

-   Fehler beim Button „Zufällig wählen" im 2-Stationen-Modus behoben.
-   Fußballübung wird korrekt aus der Fußballübungs-Liste gewählt.
-   Auswahl wird intern als zweite Station gespeichert.

### V1.083

-   Gruppeneinteilung beim Wechsel auf 2 Stationen korrigiert.
-   2 Stationen → 2 Gruppen.
-   3 Stationen → 3 Gruppen.
-   Beispiel 13 Kinder → möglichst gleichmäßig, z. B. 7 / 6.
-   Station 3 wird bei 2 Stationen nicht mehr berücksichtigt.

# Material-Gesamtliste

Die Material-Gesamtliste wurde verbessert, damit Materialien aus den
ausgewählten Übungen zusammengeführt werden.

Ein Fehler mit `null Mehrere Bälle` wurde korrigiert; die Anzeige soll
schlicht **„Mehrere Bälle"** lauten.

Exakte Version: nicht eindeutig dokumentiert.

# Aufstellungsseite

## Einstellungen

Das Aktionsfeld und das zugehörige Dropdown wurden entfernt. Das Feld
soll nur noch für Aufstellung bzw. Formation verwendet werden.

## Aufstellung berechnen

Der Button wurde von **„Beste Aufstellung berechnen"** in **„Aufstellung
berechnen"** umbenannt und ein Funktionsfehler wurde behoben.

Exakte Version: nicht eindeutig dokumentiert.

## Priorisierung

Die Priorität bei Spielern sollte auf der Spieltag-Seite zunächst
ausgeblendet werden. Danach wurde ausdrücklich entschieden, die
Priorisierung **vorerst beizubehalten**.

Aktueller Stand: Priorisierung bleibt vorhanden.

# Testspieler

## Neuer Spieler

Für Trainingsgruppen und Spielgruppen wurde ein Testspieler mit dem
Namen **„Neuer Spieler"** ergänzt.

Seine Werte sollen knapp unter dem Durchschnitt liegen.

Exakte Version: nicht eindeutig dokumentiert.

# Liga

## Google Maps

Adressen auf der Seite „Liga" wurden so angepasst, dass sie zu Google
Maps verlinkt werden.

Später wurde gewünscht, kein normales Symbol vor der Adresse zu
verwenden, sondern möglichst ein kleines Google-Maps-Symbol.

Exakte Version: nicht eindeutig dokumentiert.

# Quellen bei Übungen

Quellen sollen sichtbar und anklickbar sein:

**Quelle: Instagram-Reel**

Bekannte Zuordnung: - 2.8 Reaction Chase Game → Reel `DZntR50Oj69` - 3.6
1 gegen 1 -- Speed, Agility + Finish → Reel `DaSa9DQRLwl` - 3.7 1 gegen
1 -- Torschuss & Umschalten → Reel `DcOao1ZoT17`

# Service Worker

Der U11 Coach verwendet einen Service Worker für PWA-/Offline-Funktionen
und Caching.

Bei neuen Versionen wird die Versions-/Cachekennung aktualisiert, damit
neue Inhalte beim Nutzer geladen werden.

# V1.079

-   Quellen für Übungen wurden als anklickbare Links weiterentwickelt.
-   Quellenanzeige für die Übungen wurde überarbeitet.

## V1.080

-   Quellenzuordnung korrigiert:
    -   2.8 → `DZntR50Oj69`
    -   3.7 → `DcOao1ZoT17`
-   Quellen sollen sichtbar als „Instagram-Reel" erscheinen.

## V1.081

-   Auswahl 2 oder 3 Trainingsstationen.
-   2 Stationen: Parcours + Fußballübung.
-   3 Stationen: Parcours + Kraft/Koordination + Fußballübung.

## V1.082

-   „Zufällig wählen" im 2-Stationen-Modus repariert.
-   Fußballübung wird aus der Station-3-Liste gewählt.

## V1.083

-   Gruppeneinteilung an 2 oder 3 Stationen angepasst.

## V1.084

-   Bei 3.6 wird die Quelle als anklickbares „Instagram-Reel" angezeigt.

## V1.085

-   Bei 3.5 Funino 3 gegen 3:
    -   4 kleine Tore
    -   mehrere Bälle

# Noch nicht eindeutig zugeordnet

Folgende bekannte Änderungen haben aus dem bisherigen Gespräch keine
sicher belegbare Einzel-Versionsnummer: - Trainingsvorlage -
Trainingsnotizen - Wechsel-Assistent - Neuer Spieler -
Google-Maps-Verlinkung - Google-Maps-Symbol - Material-Gesamtliste -
„null Mehrere Bälle"-Fehler - Änderungen an der Aufstellungsseite -
„Aufstellung berechnen" - Prioritätsanzeige - verschiedene ältere
Übungsänderungen - frühere Versionen zwischen V1.065 und V1.073

Diese Punkte werden bewusst nicht mit erfundenen Versionsnummern
versehen.

# Regeln für zukünftige Versionen

Bei jeder neuen Version dokumentieren: 1. Versionsnummer 2. Datum 3.
neue Funktionen 4. Änderungen 5. Fehlerbehebungen 6. Änderungen an
Übungen 7. neue/geänderte Bilder 8. neue/geänderte Quellen 9.
Materialänderungen 10. Service-Worker-/Cache-Änderungen 11.
durchgeführte Tests

## Linkprüfung

Vor Ausgabe jeder neuen Version werden alle externen Links geprüft: -
URL syntaktisch korrekt - Link anklickbar - Ziel erreichbar bzw.
plausibel - richtige Zuordnung zur Übung - Google-Maps-Links führen zur
vorgesehenen Adresse - keine alten oder falschen Quellen bleiben
zusätzlich in der App

## Aktueller Stand

**Aktuelle bekannte Version: V1.112**

**Nächste Version: offen**


## V1.086
- Versionshistory als kleine Kachel auf der Startseite hinzugefügt.
- Kachel unterhalb der „Nächstes Spiel“-Kachel vorgesehen.
- Vollständige Versionshistory in die ZIP aufgenommen.


## V1.087
- Versionshistory-Kachel auf der Startseite an das Ende des Startseiteninhalts verschoben, direkt unterhalb der „Nächstes Spiel“-Anzeige.


## V1.088
- Versionshistory-Kachel von der Startseite entfernt.
- Die untere Versionsangabe „SpVgg Erdweg U11 (V1.088 by Mike)“ öffnet jetzt die Versionshistory.


## V1.090
- Die Versionshistory-Kachel wurde entfernt.
- Nur die Versionsnummer „V1.090“ im Footer ist anklickbar und öffnet die mitgelieferte Versionshistory-Datei.
- Die Linkfarbe bleibt weiß bzw. übernimmt die bestehende Footer-Farbe.


## V1.091
- Fehlerhafte verschachtelte Verlinkung der unteren Versionsangabe behoben.
- Nur die Versionsnummer V1.091 ist anklickbar und öffnet die Versionshistory.
- Die übrige Fußnote bleibt unverlinkt und weiß.


## V1.092
- Untere Versionsfußnote an das Ende der Seite verschoben, damit sie nicht oben bei einzelnen Unterseiten erscheint.


## V1.093
- Den reservierten Breadcrumb-Platz aus V1.092 wieder entfernt.
- Die Trainingsgruppen-Seite und andere Seiten springen dadurch nicht mehr unnötig nach unten.
- Breadcrumb-Änderungen aus V1.092 verworfen.


## V1.094
- Zusätzlichen oberen Abstand der Seite „Trainingsgruppen“ entfernt.
- Die Trainingsgruppen-Seite steht wieder auf derselben vertikalen Ausgangsposition wie die übrigen Unterseiten.


## V1.095
- Übungsbilder und App-Icons auf die GitHub-Dateien im Ordner `bilder/` umgestellt.
- Die unveränderten Bilder und Icons sind nicht mehr Bestandteil der Versions-ZIP.
- `manifest.webmanifest` wurde aktualisiert, damit die App-Icons aus dem GitHub-Ordner geladen werden.


## V1.097
- Nur die Startseiten-Hauptkachel erhält oberhalb einen zusätzlichen Abstand von 20 px.
- Andere Seiten bleiben unverändert und werden nicht nach unten verschoben.
- Der Abstand entspricht optisch dem Platz des „← Auswahl“-Elements auf Unterseiten.


## V1.098
- Neue Startseiten-Kachel „Spielerkader“ vor „Timer & Stoppuhr“ hinzugefügt.
- Eigene Spielerkader-Seite mit 10 Kaderspielern und 4 Ersatzspielern hinzugefügt.


## V1.099
- Spielerkader auf die bereits im U11 Coach verwendeten vollständigen Spielernamen angepasst.
- Kaderspieler nach Stärke absteigend angeordnet.
- Stärkewerte werden nicht angezeigt.
- Ersatzspieler bleiben separat unter „Ersatz“.


## V1.100
- In der Spielerkader-Ansicht stehen Bastian, Maximilian Rohbeck und Lucas Stegmair unabhängig von ihrem Stärkewert immer an erster Stelle.
- Die Stärkewerte bleiben ausgeblendet.


## V1.101
- `Spielerwerte.xlsx` ist jetzt die zentrale Quelle für die Spielerwerte.
- Die App lädt die aktuelle Excel-Datei aus dem GitHub-Repository.
- Die Spielerkader-Ansicht zeigt pro Spieler alle 7 Werte: Torwart, Abwehr, Mittelfeld, Sturm, Spielmacher, Ausdauer und Körper.
- Bastian, Maximilian Rohbeck und Lucas Stegmair bleiben im Kader immer ganz oben.


## V1.102
- In der Spielerkader-Ansicht werden keine Spielerwerte mehr angezeigt.
- `Spielerwerte.xlsx` bleibt die zentrale Quelle der Werte und wird intern für Spielerbewertung, positionsbezogene Stärke und Aufstellungs-/Berechnungslogik verwendet.


## V1.103
- Fehler beim Zurückkehren von „Spielerkader“ zur Startseite behoben.
- `playerRosterMode` wird beim Öffnen der Startseite jetzt ebenfalls ausgeblendet.


## V1.104
- In der Spieltags-Kachel „Anwesende Spieler & Positionen“ wurde die Bearbeitungsmöglichkeit der einzelnen Spieler entfernt.
- Spielerwerte werden dort weder angezeigt noch sind sie dort anpassbar.
- Positionsangaben und Anwesenheitsauswahl bleiben erhalten.


## V1.105
- Positionsprioritäten werden jetzt aus dem zweiten Tabellenblatt `Positionspriorität` der GitHub-Datei `Spielerwerte.xlsx` geladen.
- In der Seite „Spielerkader“ wird die Positionspriorität jedes Spielers als Reihenfolge angezeigt.
- Spielerwerte bleiben in dieser Ansicht ausgeblendet.


## V1.106
- In der Spielerkader-Ansicht wird pro Spieler nur noch die erste Positionspriorität angezeigt.
- Die weiteren Prioritäten bleiben intern für Berechnungen verfügbar.


## V1.107
- Positionsprioritäten werden ausschließlich aus dem Tabellenblatt `Positionspriorität` der `Spielerwerte.xlsx` gelesen.
- Die Aufstellung, der Spieltag und der Wechsel-Assistent verwenden damit dieselbe Excel-Prioritätsquelle.
- Fest im Code hinterlegte Spieler-Positionslisten dienen nicht mehr als Prioritätsquelle.


## V1.108
- Fehler beim Einlesen des Tabellenblatts `Positionspriorität` behoben.
- Spaltennamen der Prioritätstabelle werden nun robust gegen Groß-/Kleinschreibung, Leerzeichen und Umlaute erkannt.
- Das zweite Tabellenblatt wird als Fallback automatisch für die Positionsprioritäten verwendet.


## V1.109
- Einlesen der Positionsprioritäten aus `Spielerwerte.xlsx` korrigiert.
- Die Tabelle im Blatt `Positionspriorität` wird nun anhand der tatsächlichen Kopfzeile gesucht, auch wenn Titel und Hinweiszeilen darüber stehen.
- Priorität 1–3 wird dadurch korrekt aus Excel übernommen.


## V1.110
- Fehler in der Spieltagsanzeige „Anwesende Spieler & Positionen“ behoben.
- Nach dem asynchronen Laden der `Spielerwerte.xlsx` wird die Spielerliste des Spieltags erneut gerendert.
- Dadurch werden die aus Excel geladenen Positionsprioritäten/Positionen auch im Spieltag korrekt angezeigt.
- Spielerwerte und Bearbeitungsmöglichkeit bleiben dort weiterhin ausgeblendet.


## V1.111
- Automatische Aktualisierung des Service Workers beim Start ergänzt.
- Bei einer neuen Service-Worker-Version wird die Seite nach dem Aktivieren automatisch neu geladen.
- `index.html` wird beim Seitenaufruf bevorzugt direkt aus dem Netzwerk geladen; der Cache dient als Fallback für Offline-Betrieb.
- `Spielerwerte.xlsx` wird vom Service Worker nicht mehr zwischengespeichert und bei jedem Laden frisch angefordert.
- Bilder, Icons und sonstige statische Ressourcen bleiben für geringe Ladezeit und Datenverbrauch im Cache.


## V1.112
- Bei „2.8 – Reaction Chase Game“ wurde die doppelte Quellenangabe aus der Beschreibung entfernt.
- Die vorhandene anklickbare Quelle „Instagram-Reel“ bleibt erhalten.


## V1.116
- Der aktuelle Spielerkader wurde auf 16 Spieler aktualisiert.
- Die drei Trainerkinder Bastian, Maximilian Rohbeck und Lucas Stegmair stehen immer an erster Stelle im Spielerkader.
- Die übrigen Spieler sind Emin, Frederik, Maximilian Mätzig, Ludwig, Lukas Bühling, Lukas Kreitmair, Noah, Daniel, Kristof, Kenan, Maxim, Johannes Suppmair und Ali.
- Die separate Rubrik „Ersatz“ wurde entfernt; alle genannten Spieler werden gemeinsam unter „Spielerkader“ angezeigt.

## V1.123
- Trikotnummer von Noah im Spielerkader von 9 auf 13 geändert.


## V1.126
- Auf der Spielerkader-Seite werden bei jedem Spieler alle drei aus Excel geladenen Positionsprioritäten angezeigt.
- Die offenen Trikotnummern werden am unteren Ende des Spielerkaders angezeigt.
- Im Excel-Blatt `Trikotnummern` werden die offenen Nummern 8 und 14 ausgewiesen.
- Trikotnummern und Positionsprioritäten bleiben weiterhin vollständig über `Spielerwerte.xlsx` steuerbar.


## V1.128
- Die Ermittlung der offenen Trikotnummern erkennt Mehrfachnummern robust, z. B. "1 / 9" oder "1+9".
- Dadurch werden bei Maximilian Rohbeck sowohl die 1 als auch die 9 als vergeben berücksichtigt.
- Aktuell offene Nummern bleiben 8 und 14.


## V1.149
- Station 2 „Pass- und Ballübung“ mit vier auswählbaren Übungen ergänzt.
- Übungen: „Kurzpasskombi 1“, „Rückenpass“, „Centerspieler“ und „Schattenflucht“.
- Station 2 verwendet wie Station 3 Zufallsauswahl, Detailansicht, Materialanzeige und Quellenlink.
- Die Übungsbeschreibungen und Materialangaben wurden kompakt für den U11-Trainingsbetrieb aufbereitet.

## V1.160
- Für „2.7 – Warmup Drill“ die bisherige Grafik durch die neu bereitgestellte Grafik ersetzt.
- Die neue Grafik liegt als `bilder/2.7-warmup-drill.png` vor und wird lokal verwendet.

## V1.163
- Die Spielerbasis wird jetzt vollständig aus `Spielerwerte.xlsx` geladen. Neue Spieler müssen nicht mehr im HTML hart codiert werden.
- Der bisherige Testspieler „Neuer Spieler“ wird beim Laden der aktuellen Excel-Datei nicht mehr übernommen; „Jonas“ kann dadurch direkt aus Excel verwendet werden.
- Weitere neue Excel-Spieler wie „Florian“ werden automatisch in die App übernommen.
- Anwesenheitslisten, Trainingsgruppen und Spielerauswahl aktualisieren sich nach dem Excel-Laden mit der aktuellen Spielerliste.
- Die bestehende 10er-Kernbesetzung bleibt im Spielerkader priorisiert; weitere Spieler aus Excel werden automatisch unter „Ersatz“ ergänzt.


## V1.228
- Anzeige für Frederik/Frederick, Florian, Ludwig und Daniel auf den Vornamen verkürzt; vorhandene interne Spielernamen und Datenzuordnungen bleiben unverändert.


## V1.229
- Die automatisch berechnete Wechselplanung ist jetzt direkt bearbeitbar.
- Spieler auf dem Spielfeld können angetippt werden, um Positionen zu tauschen, Spieler zu ersetzen oder Positionen zu leeren.
- Änderungen an der automatischen Wechselplanung gelten nur für das jeweilige Viertel; die übrigen Viertel des Vorschlags bleiben unverändert.
- Spielzeitübersicht und Torwartübersicht werden nach jeder manuellen Anpassung aktualisiert.




## V1.236
- Der aktuelle TPD-Trainingsplan wurde geleert; die vier Phasen Aktivierung, Spielphase 1, Zwischenblock und Spielphase 2 sowie ihre Zeitstruktur bleiben erhalten.
- In der Aktivierung ist jetzt die Passfolge A–F mit anschließendem Hütchenslalom und Torschuss auswählbar; die vom Trainer bereitgestellte Grafik wird direkt in der Übungsbeschreibung angezeigt.
- In Spielphase 1 ist jetzt die Spielform „Vom 1 gegen 0 zum 6 gegen 6“ auswählbar, bei der sich die Spielerzahl schrittweise um jeweils einen Spieler erhöht.
- Zwischenblock und Spielphase 2 bleiben vorerst ohne hinterlegte Übungen.


## V1.240
- Fehler in der Versionsprüfung behoben: Die intern verglichene App-Version entsprach nicht der veröffentlichten Version und löste dadurch dauerhaft einen Update-Hinweis aus.
- Interne App-Version, Fußzeilenanzeige, version.json und Service-Worker-Cache auf V1.240 synchronisiert.

## V1.246
- Unterhalb der beiden Mannschaftslisten auf der Seite „Nikolausturnier 2026“ einen Link zum myTMAN-Turnierplan ergänzt.
- Der Link öffnet den Turnierplan in einem neuen Browser-Tab.

## V1.262
- Reihenfolge der Turniere in der Hallenturnier-Übersicht angepasst: „Nikolausturnier 2026“ steht jetzt an erster Stelle.
- Die Reihenfolge der übrigen Turniere bleibt Egenburg, Sulzemoos und Amperland.
