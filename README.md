# M210 – Cloud Computing & Container

Lernrepository zum Modul 210 (ÜK). Enthält die praktischen Docker-Aufgaben sowie eine Zusammenfassung der behandelten Cloud-, Git- und Container-Themen.

- [Lerndokumentation](LERNDOKU.md)
- [Separate Git-Übung mit Branching und Merge](https://github.com/Sp1kedCherryX0/git-uebung)

## Voraussetzungen

- Windows mit aktivierter Hardware-Virtualisierung und WSL 2
- Rancher Desktop (nach Absprache statt Docker Desktop), Container Engine: dockerd (Moby)
- PowerShell und Git
- Docker Scout CLI für den Sicherheitscheck (separate Installation möglich)

~~~powershell
wsl -l -v
docker version
docker compose version
docker info
docker run --rm hello-world
~~~

Rancher Desktop muss gestartet sein. Falls ein Container nicht startet, zuerst mit Docker ps die laufenden Container und die belegten Ports prüfen.

## Projektübersicht

| Projekt | Inhalt | Lokale Adresse |
| --- | --- | --- |
| [docker-uebung](docker-uebung/) | Eigene Nginx-Website, Image-Build, Registry und Persistenz | http://localhost:8080 |
| [webserver-uebung](webserver-uebung/) | Vergleich Bind-Mount und Image-Build | http://localhost:8080 und http://localhost:8081 |
| [python-docker](python-docker/) | Flask-Webserver, File-Reader, Docker Scout und Bind-Mount | http://localhost:8080/?name=Test und http://localhost:8081 |
| [compose-demo](compose-demo/) | Flask und Redis mit Healthcheck, Persistenz und Watch | http://localhost:8000 |
| [Compose-Website](webserver-uebung/docker-compose.yml) | Statische Website mit Nginx und Compose | http://localhost:8080 |

## Repository herunterladen

~~~powershell
git clone https://github.com/Sp1kedCherryX0/M210.git
cd M210
~~~

Die folgenden Beispiele starten jeweils im Hauptordner des geklonten Repositorys. Nach jedem Projekt wieder mit Pop-Location zurückwechseln.

**Wichtig:** Die Übungen verwenden teilweise dieselben Ports. Starte nur die Container einer Übung gleichzeitig oder verwende freie Host-Ports. Falls ein gleichnamiger Container bereits existiert, diesen gezielt stoppen und entfernen, bevor er neu erstellt wird. Keine fremden Container oder Daten löschen.

## 1. Docker-Übung: eigene Website

~~~powershell
Push-Location docker-uebung
docker build -f Dockerfile.app -t m210-web:v1 .
docker run -d -p 8080:80 --name m210-web -v "${PWD}/daten:/app/daten" m210-web:v1
Start-Process "http://localhost:8080"
~~~

Persistenz prüfen:

~~~powershell
docker exec m210-web sh -c "echo Test > /app/daten/test.txt"
Get-Content ./daten/test.txt
~~~

Container nach dem Test entfernen (lokale Daten bleiben erhalten):

~~~powershell
docker stop m210-web
docker rm m210-web
Pop-Location
~~~

## 2. Webserver: Bind-Mount und Image-Build

~~~powershell
Push-Location webserver-uebung

# Variante A: lokale HTML-Datei einbinden
docker run -d -p 8080:80 --name web-vol -v "${PWD}/app/web:/usr/share/nginx/html:ro" nginx
Start-Process "http://localhost:8080"

# Variante B: HTML-Datei ins Image kopieren
docker build -f dockerfiles/Dockerfile.web.docker -t mein-webserver .
docker run -d -p 8081:80 --name web-build mein-webserver
Start-Process "http://localhost:8081"

docker ps
~~~

Eine Änderung an app/web/index.html wird bei Variante A nach dem Aktualisieren im Browser sichtbar. Bei Variante B ist ein erneuter Build und ein neuer Container nötig.

~~~powershell
docker stop web-vol web-build
docker rm web-vol web-build
Pop-Location
~~~

## 3. Python-Webserver und File-Reader

~~~powershell
Push-Location python-docker

# Flask-Webserver
docker build -f dockerfiles/Dockerfile.python -t m210-python-web:v1 .
docker run -d -p 8080:8080 --name python-web m210-python-web:v1
Start-Process "http://localhost:8080/?name=Test"

# File-Reader ohne Bind-Mount
docker build -f dockerfiles/Dockerfile.reader -t file-reader:v1 .
docker run -d -p 8081:8080 --name file-reader file-reader:v1
Start-Process "http://localhost:8081"
~~~

Ändere data.txt auf dem Host. Beim ersten File-Reader bleibt die Ausgabe unverändert, weil die Datei beim Build kopiert wurde.

~~~powershell
Set-Content -Encoding utf8 app/file-reader/data.txt "Neue Daten"
docker stop file-reader
docker rm file-reader

# File-Reader mit Bind-Mount
docker run -d -p 8081:8080 --name file-reader -v "${PWD}/app/file-reader/data.txt:/data/data.txt:ro" file-reader:v1
Set-Content -Encoding utf8 app/file-reader/data.txt "Bind-Mount funktioniert!"
Start-Process "http://localhost:8081"
~~~

Beim Aktualisieren im Browser wird der neue Inhalt ohne Build angezeigt. Falls ein Editor die Datei durch eine neue Datei ersetzt und Änderungen nicht sichtbar werden, die Datei direkt mit Set-Content ändern oder den Bind-Mount neu erstellen.

### Sicherheitscheck

~~~powershell
docker scout version
docker scout cves m210-python-web:v1
docker pull python:3.11
docker pull python:3.11-alpine
docker scout cves python:3.11
docker scout cves python:3.11-alpine
docker images python
~~~

~~~powershell
docker stop python-web file-reader
docker rm python-web file-reader
Pop-Location
~~~

Flask verwendet hier den Entwicklungsserver; für einen produktiven Betrieb ist ein geeigneter WSGI-Server erforderlich.

## 4. Docker Compose: Flask und Redis

~~~powershell
Push-Location compose-demo
if (-not (Test-Path .env)) { Copy-Item config.example .env }
docker compose version
docker compose config
docker compose up -d --build
docker compose ps
Start-Process "http://localhost:8000"
docker compose exec redis redis-cli ping
docker compose exec redis redis-cli GET hits
~~~

Bei jedem Seitenaufruf steigt der Besucherzähler. Redis ist intern unter redis:6379 erreichbar; Flask lauscht auf Port 5000. Der Host-Port 8000 wird in config.example definiert. Redis verwendet einen Healthcheck und ein persistentes Named Volume.

~~~mermaid
flowchart LR
    B["Browser :8000"] -->|"8000:5000"| W["Flask :5000"]
    W -->|"redis:6379"| R["Redis"]
    R --> V[("redis-data")]
~~~

Persistenz testen:

~~~powershell
docker compose down
docker compose up -d
docker compose exec redis redis-cli GET hits
~~~

Compose Watch ausprobieren (optional; Ctrl+C beendet die Sitzung):

~~~powershell
docker compose down
docker compose up --watch
~~~

In einem zweiten Terminal app.py bearbeiten. Änderungen werden synchronisiert; Änderungen an requirements.txt lösen einen Build aus. Zum Abschluss:

~~~powershell
docker compose down
Pop-Location
~~~

**Achtung:** docker compose down -v löscht die zugehörigen Volumes. Die Konfiguration benötigt eine Compose-Version mit Unterstützung für include und sync+restart.

## 5. Docker Compose: eigene HTML-Website

~~~powershell
Push-Location webserver-uebung
docker compose -f docker-compose.yml config
docker compose -f docker-compose.yml up -d
docker compose -f docker-compose.yml ps
Start-Process "http://localhost:8080"
~~~

Nginx liefert die Dateien aus app/web über einen Read-only Bind-Mount aus. Der Host-Port 8080 wird auf den Container-Port 80 abgebildet. Vor dem Start muss Port 8080 frei sein.

~~~powershell
docker compose -f docker-compose.yml down
Pop-Location
~~~

## Images über GHCR veröffentlichen

Beispiel mit dem zuvor lokal gebauten Image mein-webserver (im persönlichen GitHub-Konto den eigenen Benutzernamen verwenden):

~~~powershell
$githubUser = Read-Host "GitHub-Benutzername (kleingeschrieben)"
$token = Read-Host "Personal Access Token (classic)" -MaskInput
$token | docker login ghcr.io -u $githubUser --password-stdin
Remove-Variable token
docker tag mein-webserver "ghcr.io/$githubUser/mein-webserver:v1"
docker push "ghcr.io/$githubUser/mein-webserver:v1"
docker pull "ghcr.io/$githubUser/mein-webserver:v1"
docker run -d -p 8082:80 --name web-registry "ghcr.io/$githubUser/mein-webserver:v1"
Start-Process "http://localhost:8082"
~~~

Für einen Push ist beim persönlichen PAT (classic) die Berechtigung write:packages nötig; für private Packages benötigt der Pull entsprechende Leserechte. Tokens nie im Repository speichern. GitHub-Repositories enthalten den Quellcode, GHCR speichert fertige Images.

## Weitere Lernaufgaben

Die [Lerndokumentation](LERNDOKU.md) enthält auch Cloud-Service- und Deployment-Modelle, Anbietervergleich, Git, FTP/FTPS, VM- und Container-Architektur, Alpine Linux, CI/CD, Container-Orchestrierung, Deployment-Strategien, Docker Compose, Architekturdiagramme und Fehlerbehebung.

Die CI/CD-Konfiguration wird als Denkanstoss dokumentiert und nicht als aktiver Workflow eingerichtet. Die FTP-Collage und tatsächliche Scout-Scanwerte sind nicht im Repository dokumentiert bzw. vorhanden. Die lokalen Laufzeittests und GHCR-Packages wurden nicht erneut überprüft.

## Quellen

- [NIST SP 800-145](https://csrc.nist.gov/pubs/sp/800/145/final)
- [Docker-Dokumentation](https://docs.docker.com/)
- [Rancher Desktop](https://docs.rancherdesktop.io/)
- [Git-Dokumentation](https://git-scm.com/doc)
- [GitHub-Dokumentation](https://docs.github.com/)
- [Python-Dokumentation](https://docs.python.org/3/library/venv.html)

- [Docker Compose Tutorial](https://docs.docker.com/compose/gettingstarted/)
