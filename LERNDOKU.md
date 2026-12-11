# Lerndokumentation – M210 Cloud Computing

**Lerntage:** 09.12.2026 bis 11.12.2026  
**Repository-Dokumentation:** 11.12.2026

**Themen:** Cloud Computing, Git, FTP, Virtualisierung, Docker, Nginx, Python, Container-Sicherheit, Datenhaltung, CI/CD, Container-Orchestrierung und Docker Compose.

**Werkzeuge:** PowerShell, Git, GitHub, curl, Rancher Desktop, WSL 2, Docker, Nginx, Python, Flask, GitHub Container Registry (GHCR) und Docker Scout.

Die praktischen Startbefehle sind in der [README](README.md) zusammengefasst. Diese Dokumentation erklärt die Aufgaben, Beobachtungen und wichtigsten Lerninhalte. Erwartete Ergebnisse werden von tatsächlich bestätigten Ergebnissen unterschieden.

## 1. Grundlagen von Cloud Computing (NIST SP 800-145)

Cloud Computing stellt einen gemeinsamen Pool konfigurierbarer IT-Ressourcen (Netzwerke, Server, Speicher, Anwendungen und Dienste) über ein Netzwerk bereit. Ressourcen können nach Bedarf schnell bezogen und wieder freigegeben werden, mit geringem Verwaltungsaufwand oder wenig Interaktion mit dem Anbieter.

### Fünf Merkmale

| Merkmal | Einfache Erklärung |
| --- | --- |
| On-Demand Self-Service | Ressourcen selbstständig nach Bedarf beziehen. |
| Broad Network Access | Über ein Netzwerk und verschiedene Endgeräte zugreifen. |
| Resource Pooling | Anbieter bündeln Ressourcen für mehrere Kunden. |
| Rapid Elasticity | Kapazität schnell vergrössern und verkleinern. |
| Measured Service | Nutzung messen, überwachen und gegebenenfalls abrechnen. |

**Economies of Scale (Skaleneffekt):** Fixkosten verteilen sich bei grossen Anbietern auf mehr Recheneinheiten. So können die durchschnittlichen Kosten pro Einheit sinken.

## 2. Cloud Service Modelle

Service Modelle beschreiben, welche technischen Aufgaben der Anbieter übernimmt.

| Modell | Kunde verwaltet hauptsächlich | Anbieter verwaltet hauptsächlich | Beispiel |
| --- | --- | --- | --- |
| On-Premises (kein Cloud-Service-Modell) | Alles selbst | – | Eigener Server |
| IaaS | Betriebssystem, Laufzeitumgebung, Anwendungen, Daten | Hardware, Netzwerk, Virtualisierung | AWS EC2 |
| PaaS | Eigene Anwendung und Daten | Infrastruktur, OS und Laufzeitumgebung | Heroku |
| SaaS | Nutzung, Inhalte, Zugriffe und Einstellungen | Fertige Anwendung und zugrunde liegende Plattform | Microsoft 365 |

Je mehr der Anbieter übernimmt, desto geringer ist der eigene Verwaltungsaufwand. Verantwortung für Daten, Zugriffsrechte und sichere Nutzung bleibt beim Kunden im Rahmen des Shared-Responsibility-Modells.

## 3. Cloud Deployment Modelle

| Modell | Erklärung | Beispiel |
| --- | --- | --- |
| Public Cloud | Öffentlich angebotene Cloud-Infrastruktur | AWS, Azure, Google Cloud |
| Private Cloud | Exklusiv für eine Organisation | Interne Cloud einer Bank |
| Community Cloud | Exklusiv für mehrere Organisationen mit gemeinsamen Anforderungen | Gemeinsame Cloud mehrerer Spitäler |
| Hybrid Cloud | Mindestens zwei unterschiedliche, technisch verbundene Cloud-Infrastrukturen | Private und Public Cloud |

**Merksatz:** Deployment beschreibt, wie und für wen die Cloud bereitgestellt wird. Service beschreibt, was bereitgestellt und wer welche Schichten verwaltet.

## 4. Vergleich führender Cloud-Anbieter

### Portfolio

| Dienst | Funktion | AWS | Azure | Google Cloud |
| --- | --- | --- | --- | --- |
| Virtuelle Maschinen | Virtuelle Computer und Betriebssysteme ausführen | EC2 | Virtual Machines | Compute Engine |
| Objektspeicher | Dateien, Medien und Backups speichern | S3 | Blob Storage | Cloud Storage |
| Datenbanken | Strukturierte Daten speichern und abfragen | RDS | Azure SQL | Cloud SQL |
| KI / ML | Modelle entwickeln, trainieren und einsetzen | SageMaker | Azure Machine Learning | Vertex AI |
| Netzwerk | Cloud-Ressourcen verbinden und isolieren | VPC | Virtual Network | VPC |
| Kubernetes | Containerisierte Anwendungen verwalten und skalieren | EKS | AKS | GKE |
| Serverless | Code oder Anwendungen ohne eigene Serververwaltung ausführen | Lambda | Functions | Cloud Run |

### Vergleichsmatrix

| Kriterium | AWS | Azure | Google Cloud |
| --- | --- | --- | --- |
| Fokus | Breites Service-Angebot | Enterprise und Hybrid Cloud | Datenanalyse, KI und Container |
| Kosten | Nutzungsabhängig, Savings Plans | Nutzungsabhängig, Reservierungen und Lizenzvorteile | Nutzungsabhängig, Rabatte bei längerfristiger Nutzung |
| Skalierbarkeit | Auto Scaling | Autoscale | Autoscaling |
| Sicherheit | IAM, Shield | Entra ID, Defender | Cloud IAM, Cloud Armor |
| Verfügbarkeit | Regionen und Availability Zones | Regionen und Availability Zones | Regionen und Zonen |
| Support | Basisangebote und kostenpflichtige Pläne | Verschiedene Supportpläne | Verschiedene Supportpläne |
| Stärken | Flexibilität und Produktauswahl | Microsoft-Integration | Kubernetes, Big Data und KI |

Die Verfügbarkeit hängt vom Dienst, der Region und der Architektur ab. Ein konkreter Preisvergleich erfordert gleiche Region, Leistung, Speicher, Laufzeit und Datenverkehr.

Preisrechner: [AWS](https://calculator.aws/), [Azure](https://azure.microsoft.com/en-us/pricing/calculator/), [Google Cloud](https://cloud.google.com/products/calculator).

## 5. Basis Git Workflow

**Ziel:** Dateien versionieren, einen Feature-Branch erstellen und mergen sowie ein Repository auf GitHub veröffentlichen.

~~~text
Working Directory -- git add --> Staging Area -- git commit --> Lokales Repo -- git push --> Remote Repo
~~~

- Working Directory: Dateien werden bearbeitet.
- Staging Area: Auswahl für den nächsten Commit.
- Lokales Repository: Gespeicherte Commits mit Hash und Nachricht.
- Remote Repository: Gemeinsame Kopie auf GitHub oder GitLab.
- git pull: Änderungen vom Remote holen und in den lokalen Branch integrieren.
- git clone: Ein bestehendes Repository kopieren.
- HEAD: Verweist normalerweise auf den aktuell ausgecheckten Branch.

### Wichtige Befehle

| Befehl | Funktion |
| --- | --- |
| git init -b main | Repository initialisieren |
| git status | Arbeitsverzeichnis und Staging Area prüfen |
| git add datei | Datei für Commit vormerken |
| git commit -m "Nachricht" | Snapshot lokal speichern |
| git switch -c feature-kontakt | Branch erstellen und wechseln |
| git switch main | Zum Hauptbranch wechseln |
| git merge feature-kontakt | Änderungen zusammenführen |
| git log --oneline --graph --all | Historie visualisieren |
| git remote add origin URL | Remote-Verbindung anlegen |
| git remote -v | Remote-Verbindungen anzeigen |
| git push -u origin main | Branch hochladen und Upstream setzen |
| git ls-files | Versionierte Dateien anzeigen |

### Praktische Umsetzung und Ergebnis

1. index.html erstellt und committet.
2. .env und server.log erstellt, über .gitignore ausgeschlossen.
3. Branch feature-kontakt erstellt, Kontaktseite und E-Mail ergänzt.
4. Auf main gewechselt und style.css erstellt.
5. Feature-Branch mit main gemergt und Historie kontrolliert.
6. Repository auf GitHub gepusht.

Beim Branchwechsel verschwand kontakt.html aus dem Arbeitsverzeichnis; nach dem Merge war die Datei wieder vorhanden.

Das [Git-Repository](https://github.com/Sp1kedCherryX0/git-uebung) wurde geprüft: sechs Commits, ein Merge-Commit und die vier geforderten Dateien. .env und server.log sind im aktuellen Stand nicht vorhanden. Eine bereits versionierte Datei wird durch einen späteren .gitignore-Eintrag nicht automatisch entfernt. Geheimnisse gehören grundsätzlich nicht in Git.

Fehlerbehebung: Vor dem Commit muss git add ausgeführt werden. Bei einem Authentifizierungsfehler für HTTPS wird ein GitHub-Login über einen Credential Manager oder ein geeigneter Token benötigt. Wenn origin fehlt, muss zunächst die Remote-Verbindung angelegt werden.

## 6. Manueller Upload mit FTP / FTPS

**Ziel:** Eine HTML-Collage zum Thema Cloud erstellen und in den eigenen Ordner auf dem Schulserver hochladen.

Da FileZilla nicht verwendet werden konnte, wurde curl in PowerShell als FTP-Client eingesetzt. FTPS ist FTP mit TLS-Verschlüsselung; SFTP ist ein anderes Protokoll.

~~~powershell
curl.exe --version
cd "$HOME/Downloads"
Get-ChildItem cloud-collage.html
Start-Process ./cloud-collage.html
curl.exe --ssl-reqd --user deploy --list-only "ftp://hoster.learn2cloud.ch/"
$ordner = Read-Host "Vorname und Nachname ohne Leerzeichen"
curl.exe --ssl-reqd --user deploy --ftp-create-dirs -T cloud-collage.html "ftp://hoster.learn2cloud.ch/$ordner/index.html"
Start-Process "https://hoster.learn2cloud.ch/$ordner/index.html"
~~~

- Der lokale Dateiname kann sich vom Zielnamen index.html unterscheiden.
- Das Passwort wird interaktiv eingegeben und nicht dokumentiert.
- Der eigene Ordner wird automatisch erstellt, falls die Berechtigung vorliegt.

**Beobachtung:** Beim Login trat Fehler 530 (Access denied) auf. Der FTP-Server lehnte die Anmeldung ab. Zudem befand sich eine ältere index.html im Downloads-Ordner. Die richtige Collage wurde deshalb unter einem eigenen Dateinamen bereitgestellt. Ein erfolgreicher FTP-Upload ist nicht bestätigt. Die Collage ist nicht in diesem Repository enthalten.

## 7. Rancher Desktop, Virtualisierung und WSL 2

Nach Absprache mit der Kursleitung wird Rancher Desktop statt Docker Desktop genutzt. Unter Windows stellt WSL 2 eine Linux-Umgebung bereit. Mit Moby als Container Engine funktionieren normale Docker-Befehle.

~~~powershell
Get-CimInstance Win32_Processor | Select-Object Name, VirtualizationFirmwareEnabled
wsl --status
wsl -l -v
rdctl version
docker --version
docker info
docker run --rm hello-world
~~~

Der Hello-World-Container wurde erfolgreich gestartet; die Ausgabe lautete Hello from Docker!. Zuvor zeigte docker info einen Verbindungsfehler zum Docker-Daemon, vermutlich während des Starts von Rancher Desktop. Die Hardware-Virtualisierung und die vollständige spätere Ausgabe von docker info sind separat zu kontrollieren, falls ein Nachweis verlangt wird.

## 8. Container-Technologie und virtuelle Maschinen

Container verpacken eine Anwendung mit ihren benötigten Abhängigkeiten und führen sie isoliert aus. Im Gegensatz zu klassischen virtuellen Maschinen teilen Container den Kernel des jeweiligen Container-Hosts.

~~~text
VM (Typ-1-Hypervisor)        Container
---------------------        ---------------------
Anwendung                    Anwendung
Bibliotheken                 Bibliotheken
Gast-OS / eigener Kernel     Container Engine
Hypervisor                   Host-OS / Kernel
Hardware                     Hardware
~~~

Bei Typ-2-Hypervisoren kommt zusätzlich ein Hostbetriebssystem unter dem Hypervisor zum Einsatz. Unter Windows laufen Linux-Container mit Rancher Desktop in einer WSL-2-Linux-Umgebung.

| Kriterium | VM | Container |
| --- | --- | --- |
| Bereitstellung | Eher langsamer | Meist schnell |
| Speicherbedarf | Eher höher, vollständiges Gast-OS | Meist geringer |
| Portabilität | Abhängig von VM-Format und Plattform | Hoch bei kompatibler Architektur und Kernel |
| Effizienz | Mehr Ressourcen pro Instanz | Oft weniger Overhead |
| OS-Kernel | Eigener Kernel pro VM | Gemeinsamer Host-Kernel |
| Isolation | In der Regel stärker | Gemeinsamer Kernel als zusätzliche Risikofläche |

**Vorteile von Containern:** schnelle Starts, geringer Ressourcenverbrauch, reproduzierbare Deployments und gute Skalierbarkeit.

**Nachteile:** Abhängigkeit vom Host-Kernel, geringere Isolation gegenüber klassischen VMs, zusätzliche Planung für persistente Daten und Container-Sicherheit.

**Können VMs immer ersetzt werden?** Nein. Ein eigener Kernel, besondere Betriebssystemanforderungen, spezielle Hardwarefunktionen oder strengere Isolation können eine VM erforderlich machen.

**Technologien:** VMware, VirtualBox, Hyper-V, KVM und Proxmox VE im VM-Umfeld; Docker, Rancher Desktop, Podman und containerd im Container-Umfeld. Kubernetes dient der Orchestrierung von Containern.

## 9. Container, Image, Registry und Dockerfile

| Begriff | Erklärung |
| --- | --- |
| Container | Ausführbare Instanz eines Images |
| Image | Unveränderbare Vorlage mit Anwendung und Abhängigkeiten |
| Registry | Speicher- und Verteilungsdienst für Images, z. B. GHCR |
| Dockerfile | Rezept zum Erstellen eines Images |
| Layer | Ebene eines Images |
| Runtime | Software, die Container ausführt und verwaltet |

~~~text
Dockerfile -- docker build --> Image -- docker run --> Container
                               |
                          docker push
                               |
                            Registry
~~~

### Dockerfile-Anweisungen

| Anweisung | Funktion |
| --- | --- |
| FROM | Basis-Image, z. B. Python inklusive Laufzeitumgebung |
| WORKDIR | Arbeitsverzeichnis definieren |
| RUN | Befehl beim Build ausführen, z. B. pip install flask |
| COPY | Applikationscode oder Dateien ins Image kopieren |
| EXPOSE | Container-Port dokumentieren; veröffentlicht ihn nicht |
| CMD | Standard-Startbefehl setzen |

Dateisystemänderungen beim Build bilden Image-Layer; nicht jede Dockerfile-Anweisung erzeugt eine neue Dateisystemschicht. Basis-Image, installierte Abhängigkeiten und Applikationscode ergeben gemeinsam das fertige Image.

### Container Engines und Runtimes

- Docker Engine (Moby): Images und Container verwalten.
- containerd: Container-Lebenszyklus verwalten.
- runc: Container auf Betriebssystemebene ausführen.
- CRI-O: Container-Runtime für Kubernetes.
- Podman: Container ohne zentralen Daemon verwalten.

### Immutable Infrastructure

In der Praxis werden Container ersetzt statt dauerhaft manuell angepasst. Änderungen am Code oder an der Konfiguration werden versioniert, ein neues Image wird gebaut und der Container neu erstellt.

- Stop/Start oder normaler Restart: Änderungen in der beschreibbaren Container-Schicht bleiben erhalten.
- Löschen und Neuerstellen: Diese Änderungen gehen verloren.
- Externe Volumes und Bind-Mounts: Daten bleiben ausserhalb des Containers erhalten, sofern sie nicht separat gelöscht werden.

### Self-Managed vs. Fully Managed

Self-Managed bedeutet, dass Betrieb, Updates und Infrastruktur selbst verwaltet werden (z. B. Docker auf einer EC2-VM). Bei Fully Managed übernimmt der Anbieter einen grossen Teil dieser Aufgaben (z. B. AWS Fargate). Anwendungscode, Daten und Zugriffsrechte bleiben im jeweiligen Verantwortungsbereich des Kunden.

## 10. Docker-Workflow und GHCR

**Ziel:** Ein Nginx-Image bauen, lokal testen, Daten einbinden und das Image publizieren.

~~~powershell
docker build -f Dockerfile.app -t ghcr.io/sp1kedcherryx0/mein-image:v1 .
docker run -d -p 8080:80 --name meincontainer ghcr.io/sp1kedcherryx0/mein-image:v1
docker push ghcr.io/sp1kedcherryx0/mein-image:v1
~~~

Die Befehle werden im Ordner docker-uebung ausgeführt. Vor dem Push muss die Registry-Anmeldung erfolgt sein. Das persönliche PAT (classic) benötigt write:packages. Es darf nicht im Quellcode oder in Screenshots veröffentlicht werden.

### Verwaltung

| Befehl | Funktion |
| --- | --- |
| docker login ghcr.io | Registry-Anmeldung |
| docker build | Image erstellen |
| docker run | Container erstellen und starten |
| docker push / docker pull | Image hoch- / herunterladen |
| docker ps / docker ps -a | Laufende / alle Container anzeigen |
| docker stop / docker start | Container stoppen / starten |
| docker rm | Gestoppten Container löschen |
| docker exec -it NAME /bin/sh | Shell im Container öffnen |
| docker images / docker rmi | Images anzeigen / löschen |
| docker logs NAME | Logs anzeigen |
| docker system prune -a | Ungenutzte Ressourcen löschen; vorsichtig verwenden |

Parameter: -d (Hintergrund), -p HOST:CONTAINER (Port-Mapping), -t (Tag), -f (Dockerfile-Pfad), -v (Mount), --name (Containername), -it (interaktive Shell), :ro (nur lesen), . (aktueller Build-Kontext).

**Beobachtung:** Innerhalb eines Containers ist der Windows-Projektordner nicht automatisch verfügbar. Mit exit verlässt man die Linux-Shell und kehrt zu PowerShell zurück.

## 11. Eigene Website und Image-Versionierung

Die ÜK-Website wurde von einer einfachen Nginx-Seite zu einer responsiven Projektseite im violetten Design erweitert. Die im Repository gespeicherte Version trägt den Titel ÜK 210 | Cloud Studio. Sie enthält Cloud- und Docker-Inhalte, Navigation, Animationen und einen Dark Mode.

Die Dateien befinden sich in docker-uebung/index.html und webserver-uebung/app/web/index.html. Beide HTML-Dateien sind im geprüften Stand identisch.

**Update-Prozess:** HTML bearbeiten, neues Image mit einem neuen Tag bauen, alten Container stoppen und ersetzen. Danach das Image gegebenenfalls in die Registry pushen. Ein Tag wie latest ist veränderbar; ein Commit-SHA oder Versions-Tag kann zur nachvollziehbaren Versionierung verwendet werden. Ein Tag allein garantiert allerdings keine Unveränderbarkeit.

## 12. Webserver mit Docker – Volume-Mount und Image-Build

**Ziel:** Zwei Varianten für den gleichen Nginx-Webserver testen.

### Variante A – Bind-Mount

Im Ordner webserver-uebung:

~~~powershell
docker run -d -p 8080:80 --name web-vol -v "${PWD}/app/web:/usr/share/nginx/html:ro" nginx
~~~

Die lokale Website wird zur Laufzeit eingebunden. HTML-Änderungen werden beim Aktualisieren im Browser sichtbar.

### Variante B – Image-Build

Dockerfile: webserver-uebung/dockerfiles/Dockerfile.web.docker

~~~dockerfile
FROM nginx:alpine
COPY app/web/ /usr/share/nginx/html/
~~~

~~~powershell
docker build -f dockerfiles/Dockerfile.web.docker -t mein-webserver .
docker run -d -p 8081:80 --name web-build mein-webserver
~~~

Das Image enthält eine Kopie der Website. Spätere Host-Änderungen sind erst nach neuem Build und Container-Ersatz sichtbar.

| Kriterium | Bind-Mount | Image-Build |
| --- | --- | --- |
| Änderungen direkt sichtbar | Ja | Nein |
| Erneuter Build für HTML-Änderung | Nein | Ja |
| Host-Dateien erforderlich | Ja | Nein |
| Entwicklung | Besonders geeignet | Möglich |
| Produktion | Abhängig vom Einsatzzweck | Für statische Website meist besser |

Variante B ist für reproduzierbare Deployments einer statischen Website besser geeignet. Bind-Mounts sind besonders praktisch in der Entwicklung.

### Registry

~~~powershell
docker tag mein-webserver ghcr.io/sp1kedcherryx0/mein-webserver:v1
docker push ghcr.io/sp1kedcherryx0/mein-webserver:v1
docker pull ghcr.io/sp1kedcherryx0/mein-webserver:v1
docker run -d -p 8082:80 --name web-registry ghcr.io/sp1kedcherryx0/mein-webserver:v1
~~~

Die drei Varianten sind auf localhost:8080, :8081 und :8082 erreichbar, sofern die Container laufen und die Ports frei sind. Ein Pull kann bereits vorhandene lokale Layer wiederverwenden.

## 13. Alpine Linux

Alpine Linux ist eine kleine Linux-Distribution. Beispiele sind nginx:alpine und python:3.11-alpine.

- Kleinere Images und häufig schnellere Downloads.
- Weniger vorinstallierte Pakete.
- Paketmanager apk (bei Debian-basierten Images meist apt).
- Alpine nutzt musl statt glibc; dadurch sind Kompatibilitätsprobleme möglich.
- Ein kleineres Image ist nicht automatisch sicher oder frei von Schwachstellen.

~~~powershell
docker pull nginx:latest
docker pull nginx:alpine
docker images nginx
docker exec web-vol cat /etc/os-release
docker exec web-build cat /etc/os-release
~~~

Die letzten beiden Befehle benötigen die laufenden Nginx-Container. Image-Grössen hängen von Version und Plattform ab; konkrete Messwerte wurden nicht festgehalten.

## 14. CI/CD-Pipelines

CI (Continuous Integration) automatisiert Integration und Tests. CD (Continuous Delivery bzw. Continuous Deployment) unterstützt die automatisierte Auslieferung oder Bereitstellung.

Eine Pipeline mit on: push startet beim Git-Push, nicht beim lokalen Commit. Mehrere lokale Commits können gemeinsam in einem Push übertragen werden. Die Pipeline baut und publiziert ein Image; ein laufender Container wird dadurch noch nicht automatisch aktualisiert.

### Beispiel: GitHub Actions (Denkanstoss)

Die folgende YAML-Konfiguration ist an die tatsächliche Ordnerstruktur dieses Repositorys angepasst. Sie könnte als .github/workflows/docker.yml abgelegt werden. Sie wird hier nur dokumentiert, nicht aktiviert.

~~~yaml
name: Docker Build and Push
on: push
permissions:
  contents: read
  packages: write
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - name: Login
        env:
          GHCR_TOKEN: ${{ secrets.GITHUB_TOKEN }}
        run: echo "$GHCR_TOKEN" | docker login ghcr.io -u "${{ github.actor }}" --password-stdin
      - name: Build and push
        run: |
          IMAGE="ghcr.io/${GITHUB_REPOSITORY,,}-webserver"
          docker build -f webserver-uebung/dockerfiles/Dockerfile.web.docker -t "$IMAGE:latest" -t "$IMAGE:$GITHUB_SHA" webserver-uebung
          docker push "$IMAGE:latest"
          docker push "$IMAGE:$GITHUB_SHA"
~~~

Die Pipeline verwendet ein eigenes Package auf Basis des Repository-Namens, damit sie nicht versehentlich ein bereits manuell angelegtes Package überschreibt. Ein bestehendes Package muss dem Repository Schreibzugriff gewähren. Die Checkout-Version muss verfügbar sein. Für produktive Workflows sollten auch Tests, abgesicherte Versionen der Actions und ein geeigneter Deployment-Schritt berücksichtigt werden.

Der Git-Bonus prüft mit test -f index.html, ob die Datei existiert. Das ist als mögliche Pipeline beschrieben, wurde aber im Git-Übungsrepository nicht eingerichtet.

## 15. Python-Webserver mit Flask

**Ziel:** Eine Python-Anwendung erstellen und als Docker-Container veröffentlichen.

Die Datei python-docker/app/python-web/app.py liest den URL-Parameter name und gibt eine Begrüssung zurück.

- Flask: Python-Webframework.
- @app.route('/'): Route für die Startseite.
- request.args.get('name', 'World'): Name aus der URL, Standardwert World.
- escape(): Maskiert HTML-Sonderzeichen in Benutzereingaben.
- app.run(host='0.0.0.0', port=8080): Startet den Entwicklungsserver.

Dockerfile: python-docker/dockerfiles/Dockerfile.python. Es nutzt python:3.11-alpine, installiert Flask mit pip und kopiert app.py ins Image.

Im Ordner python-docker:

~~~powershell
docker build -f dockerfiles/Dockerfile.python -t ghcr.io/sp1kedcherryx0/python-web:v1 .
docker run -d -p 8080:8080 --name python-web ghcr.io/sp1kedcherryx0/python-web:v1
docker push ghcr.io/sp1kedcherryx0/python-web:v1
~~~

URL: http://localhost:8080/?name=Test. Erwartete Ausgabe: Hello, Test!

Der Flask-Entwicklungsserver ist für die Übung geeignet, nicht als produktiver Webserver vorgesehen.

## 16. Sicherheitscheck mit Docker Scout

**Ziel:** Container-Images auf bekannte Schwachstellen überprüfen und die Ergebnisse unterschiedlicher Basis-Images vergleichen.

Docker Scout erstellt bzw. analysiert eine Software-Stückliste (SBOM) und ordnet enthaltenen Komponenten bekannte Schwachstellen zu. CVE steht für Common Vulnerabilities and Exposures.

Schweregrade: Critical, High, Medium und Low. Die tatsächliche Relevanz hängt auch vom Einsatzkontext und der Erreichbarkeit der Schwachstelle ab.

### Installation und Fehlerbehebung

Rancher Desktop enthält Docker Scout nicht zwingend. Der Befehl docker scout war zunächst unbekannt. Die Windows-Version wurde aus dem offiziellen [Scout-Release-Repository](https://github.com/docker/scout-cli/releases) heruntergeladen, entpackt und als docker-scout.exe im persönlichen Plugin-Ordner unter .docker/cli-plugins abgelegt. Die Installation wurde anschliessend als erfolgreich gemeldet.

~~~powershell
docker scout version
docker scout cves ghcr.io/sp1kedcherryx0/python-web:v1
docker pull python:3.11
docker pull python:3.11-alpine
docker scout cves python:3.11
docker scout cves python:3.11-alpine
docker images python
~~~

| Image | Critical | High | Medium | Low |
| --- | --- | --- | --- | --- |
| Eigenes Python-Web-Image | – | – | – | – |
| python:3.11 | – | – | – | – |
| python:3.11-alpine | – | – | – | – |

Die tatsächlichen CVE-Zahlen sind nicht übermittelt worden. Ein Strich bedeutet nicht gemessen bzw. nicht dokumentiert, nicht null Schwachstellen. Die Scan-Ergebnisse ändern sich mit Image-Versionen und aktualisierten Schwachstellendaten.

## 17. File-Reader – COPY und Bind-Mount

**Ziel:** Build-Zeit und Laufzeit-Datenhaltung unterscheiden.

Die Flask-App python-docker/app/file-reader/app.py liest bei jedem Seitenaufruf die Datei /data/data.txt aus. Das Dockerfile kopiert data.txt beim Build in das Image.

Im Ordner python-docker:

~~~powershell
docker build -f dockerfiles/Dockerfile.reader -t file-reader:v1 .
docker run -d -p 8081:8080 --name file-reader file-reader:v1
Start-Process "http://localhost:8081"
Set-Content -Encoding utf8 app/file-reader/data.txt "Neue Daten"
~~~

Nach einer Änderung der lokalen Datei bleibt die Ausgabe beim Container ohne Mount unverändert: COPY hat die Datei während des Builds kopiert.

Danach wird der Container mit einem Bind-Mount neu erstellt:

~~~powershell
docker stop file-reader
docker rm file-reader
docker run -d -p 8081:8080 --name file-reader -v "${PWD}/app/file-reader/data.txt:/data/data.txt:ro" file-reader:v1
Set-Content -Encoding utf8 app/file-reader/data.txt "Bind-Mount funktioniert!"
~~~

Beim Aktualisieren der Seite sind die Änderungen direkt sichtbar, ohne ein neues Image zu bauen. Der Mount überlagert die Datei im Image.

| Kriterium | COPY | Bind-Mount |
| --- | --- | --- |
| Zeitpunkt | Build | Laufzeit |
| Quelle | Image-Layer | Host-Datei |
| Änderungen am Host sichtbar | Nein | Ja |
| Neuer Build nötig | Ja | Nein |
| Verwendung | Code und feste Ressourcen | Veränderbare Daten oder Konfiguration |

**Ergebnis:** Die File-Reader-App, das Dockerfile und die Testdatei sind im GitHub-Repository vorhanden. Der Inhalt der eingecheckten Testdatei lautet Bind-Mount funktioniert! Die tatsächliche laufende Container-Ausgabe wurde bei der GitHub-Prüfung nicht erneut getestet.

## 18. Virtuelle Python-Umgebung (venv)

Eine virtuelle Umgebung installiert Bibliotheken isoliert pro Python-Projekt.

~~~powershell
python -m venv .venv
./.venv/Scripts/Activate.ps1
pip install flask
deactivate
~~~

Die virtuelle Umgebung gehört nicht ins Git-Repository und wird über .gitignore ausgeschlossen. Im einfachen Docker-Image erfolgt die Isolation bereits durch den Container; eine zusätzliche venv ist dort meist nicht notwendig.

## 19. Auftrag 4.1 – Container-Orchestrierung (10.12.2026)

**Ziel:** Verstehen, wie mehrere Container automatisch verwaltet, überwacht, skaliert und aktualisiert werden.

### Warum braucht man Container-Orchestrierung?

- Viele Container auf mehreren Hosts zentral verwalten.
- Ausgefallene Instanzen automatisch neu starten oder ersetzen.
- Anfragen auf mehrere Instanzen verteilen.
- Bei Bedarf zusätzliche Instanzen bereitstellen.
- Updates kontrolliert ausrollen und die Verfügbarkeit verbessern.

### Wie funktioniert sie?

Der gewünschte Zustand wird in einer Konfiguration beschrieben, beispielsweise als Kubernetes-YAML. Der Orchestrator überwacht den tatsächlichen Zustand und versucht, Abweichungen vom gewünschten Zustand auszugleichen. Ein Scheduler weist Workloads geeigneten Nodes zu. Automatische Skalierung muss entsprechend konfiguriert werden.

~~~mermaid
flowchart TD
    A["Gewünschter Zustand: 3 Instanzen"] --> O["Orchestrator / Control Plane"]
    O --> N1["Node 1"]
    O --> N2["Node 2"]
    N1 --> P1["App v1"]
    N1 --> P2["App v1"]
    N2 --> P3["App v1"]
    P1 -. Status .-> O
    P2 -. Status .-> O
    P3 -. Status .-> O
~~~

### Technologien

| Technologie | Funktion |
| --- | --- |
| Kubernetes (K8s) | Orchestrierung von Container-Workloads über mehrere Nodes |
| Docker Swarm | Container-Orchestrierung innerhalb eines Docker-Clusters |
| HashiCorp Nomad | Orchestrierung von Containern und anderen Workloads |
| Amazon EKS | Verwaltetes Kubernetes auf AWS |
| Azure AKS | Verwaltetes Kubernetes auf Azure |
| Google GKE | Verwaltetes Kubernetes auf Google Cloud |
| OpenShift | Kubernetes-basierte Container-Plattform |
| Docker Compose | Deklarative Verwaltung zusammengehörender Container, typischerweise auf einem einzelnen Host |

Compose ist für lokale Multi-Container-Anwendungen geeignet, ersetzt jedoch nicht alle Funktionen eines Cluster-Orchestrators.

### Horizontale und vertikale Skalierung

| Horizontal | Vertikal |
| --- | --- |
| Mehr oder weniger Instanzen | Mehr oder weniger Ressourcen je Instanz |
| Scale Out / Scale In | Scale Up / Scale Down |
| Beispiel: 1 auf 3 Webserver | Beispiel: 2 auf 4 CPU-Kerne |

~~~mermaid
flowchart TD
    U["Benutzer"] --> L["Load Balancer"]
    L --> A["App 1"]
    L --> B["App 2"]
    L --> C["App 3"]
~~~

Horizontale Skalierung verteilt Anfragen auf zusätzliche Instanzen. Anwendungen sollten dabei möglichst zustandslos sein oder einen gemeinsamen externen Datenspeicher verwenden. Zustandsbehaftete Dienste benötigen zusätzliche Planung.

### Deployment-Strategien

| Strategie | Ablauf | Vorteil / Nachteil |
| --- | --- | --- |
| Recreate | Alte Version stoppen, neue starten | Einfach, aber mögliche Ausfallzeit |
| Rolling Update | Instanzen schrittweise ersetzen | Geringe Ausfallzeit bei passender Konfiguration; Versionen müssen zeitweise zusammen funktionieren |
| Blue-Green | Zweite vollständige Umgebung aufbauen und Traffic umschalten | Schneller Wechsel und möglicher Rollback; mehr Ressourcen |
| Canary | Neue Version zunächst für einen kleinen Teil des Traffics | Risiko begrenzen; Monitoring und Traffic-Steuerung erforderlich |

~~~text
Recreate:      [v1 v1 v1] -> [       ] -> [v2 v2 v2]
Rolling:       [v1 v1 v1] -> [v1 v1 v2] -> [v1 v2 v2] -> [v2 v2 v2]
Blue-Green:    [Blue: v1] aktiv | [Green: v2] bereit -> Traffic zu Green
Canary:        95 % Traffic zu v1 | 5 % zu v2 -> prüfen -> Anteil erhöhen
~~~

Die Anteile im Canary-Beispiel sind illustrative Werte, keine Messwerte aus der Übung.

**Merksatz:** Docker führt Container aus. Ein Orchestrator verwaltet den gewünschten Zustand mehrerer Workloads.

## 20. Docker Compose – Analyse und Tutorial (10.12.2026)

**Ziel:** Das offizielle Docker Compose Getting Started Tutorial nachvollziehen und eine Flask-Anwendung mit Redis als zusammengehörendes System bereitstellen.

### Architektur

~~~mermaid
flowchart TD
    U["Browser / Windows: localhost:8000"] -->|"HTTP: 8000 auf 5000"| W
    subgraph C["Compose-Projekt: internes Netzwerk"]
        W["web: Flask / Python, Port 5000"]
        R["redis: Redis, Port 6379"]
        W -->|"Redis-Protokoll: redis:6379"| R
        R -->|"AOF-Daten in /data"| V[("Named Volume: redis-data")]
    end
~~~

| Container | Aufgabe |
| --- | --- |
| web | Nimmt HTTP-Anfragen an, erhöht den Besucherzähler in Redis und gibt den Zähler an den Browser zurück. |
| redis | Verwaltet den Zähler im Arbeitsspeicher. AOF und das Named Volume ermöglichen persistente Datenhaltung. |

**Was ist Redis?** Redis ist ein schneller In-Memory-Datenspeicher, der unter anderem Schlüssel-Wert-Paare unterstützt. Typische Einsätze sind Caching, Sessions und Zähler. In dieser Übung erhöht cache.incr("hits") den Zähler atomar und liefert dessen neuen Wert zurück. Redis kann Daten zusätzlich dauerhaft speichern.

### Ports und Kommunikation

| Port | Bedeutung |
| --- | --- |
| 8000 | Host-Port für den Browser (aus APP_PORT) |
| 5000 | Interner Flask-Port |
| 6379 | Interner Redis-Port |

Compose erstellt ein internes Netzwerk. Der Service-Name redis dient als DNS-Name; Flask verbindet sich über redis:6379 mit Redis. Redis benötigt keinen veröffentlichten Host-Port. Das Port-Mapping 8000:5000 leitet Browseranfragen vom Host an den Web-Container weiter.

### Bedeutung von ENV im Dockerfile

ENV definiert Umgebungsvariablen, die ab der jeweiligen Anweisung beim Build und standardmässig in Containern verfügbar sind.

~~~dockerfile
ENV FLASK_APP=app.py
ENV FLASK_RUN_HOST=0.0.0.0
~~~

FLASK_APP gibt die Flask-Anwendung an. FLASK_RUN_HOST sorgt dafür, dass Flask nicht nur auf der Loopback-Schnittstelle lauscht. Compose kann Variablen zur Laufzeit mit environment setzen oder überschreiben. Die lokale .env-Datei wird hier für die Variablen-Ersetzung in Compose verwendet; sie ist nicht automatisch vollständig im Container verfügbar. Zugangsdaten gehören nicht in Dockerfile-ENV oder ins Image.

### Tatsächliche Projektdateien

~~~text
compose-demo/
  .dockerignore
  Dockerfile
  app.py
  compose.yaml
  infra.yaml
  config.example
  requirements.txt
~~~

- app.py: Flask-Anwendung mit Redis-Verbindung.
- requirements.txt: Abhängigkeiten flask und redis.
- Dockerfile: python:3.12-alpine, Arbeitsverzeichnis /code, Installation der Abhängigkeiten, Flask-Start.
- compose.yaml: Web-Service, Ports, Umgebungsvariablen, Abhängigkeit von Redis und Compose Watch.
- infra.yaml: Redis-Service, Healthcheck und Named Volume.
- config.example: Vorlage für die lokale .env-Datei (APP_PORT, REDIS_HOST, REDIS_PORT).
- .dockerignore: Schränkt den Build-Kontext ein, unter anderem für .env und Python-Cache.

### Starten und testen (PowerShell)

Im Hauptordner M210:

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

Erwartet: PONG beim Healthcheck und ein steigender Zähler bei wiederholten Seitenaufrufen. Die Antwort der eingecheckten Flask-App lautet "Hello from Docker! Visiters: ..." (Schreibweise unverändert aus dem Programmcode). Bei Problemen: docker compose logs web oder docker compose logs redis.

### Healthcheck und Persistenz

Redis wird in infra.yaml mit redis-cli ping geprüft. depends_on mit service_healthy verzögert den Web-Start, bis Redis bereit ist. Das ist keine dauerhafte Ausfallbehandlung: Bei einem späteren Redis-Ausfall muss die Anwendung entsprechend reagieren.

~~~powershell
docker compose exec redis redis-cli GET hits
docker compose down
docker compose up -d
docker compose exec redis redis-cli GET hits
~~~

Bei einem normalen down bleibt das Named Volume erhalten. Der Zähler sollte wieder verfügbar sein. Mit down -v würden die zugehörigen Volumes und damit auch der Zähler gelöscht.

### Compose Watch und Include

- include: Bindet infra.yaml in das Compose-Modell ein.
- develop.watch: Überwacht lokale Dateien während der Entwicklung.
- sync+restart: Synchronisiert Änderungen und startet den Dienst neu.
- rebuild: Baut beim Ändern der Abhängigkeiten das Image neu.

~~~powershell
docker compose down
docker compose up --watch
~~~

In einem zweiten Terminal app.py bearbeiten, im Browser aktualisieren und die Logs beobachten. Watch mit Ctrl+C beenden und die Umgebung herunterfahren:

~~~powershell
docker compose down
Pop-Location
~~~

Die Konfiguration benötigt eine Compose-Version mit Unterstützung für include und sync+restart. Die verwendete Flask-Option --debug ist für die lokale Entwicklung gedacht, nicht für den Produktivbetrieb.

## 21. Eigene HTML-Website mit Docker Compose (Transfer aus Auftrag 3.4)

**Ziel:** Die bestehende statische Cloud-Studio-Website deklarativ mit Compose starten, ohne den gesamten docker run-Befehl manuell anzugeben.

Die vorhandene Datei webserver-uebung/docker-compose.yml lautet:

~~~yaml
services:
  website:
    image: nginx:alpine
    container_name: compose-website
    ports:
      - "8080:80"
    volumes:
      - ./app/web:/usr/share/nginx/html:ro
    restart: unless-stopped
~~~

~~~mermaid
flowchart LR
    B["Browser: localhost:8080"] -->|"8080 auf 80"| N["Nginx-Container: Port 80"]
    H["Host: app/web/index.html"] -->|"Read-only Bind-Mount"| N
~~~

Nginx eignet sich für statische HTML-, CSS- und JavaScript-Dateien. Alpine ist eine kleine Basis-Distribution. Port 8080 wird am Host veröffentlicht und mit Port 80 im Container verbunden. Der Bind-Mount liefert die Dateien vom Host; :ro schützt den Mount vor Schreibzugriff durch den Container.

~~~powershell
Push-Location webserver-uebung
docker ps
docker compose -f docker-compose.yml config
docker compose -f docker-compose.yml up -d
docker compose -f docker-compose.yml ps
Start-Process "http://localhost:8080"
~~~

Vor dem Start muss Port 8080 frei sein. Nur den eigenen Container stoppen, der den Port belegt. Falls die ältere ausführbare Datei docker-compose verfügbar ist, kann alternativ docker-compose up -d verwendet werden.

Änderungen an app/web/index.html werden beim Neuladen im Browser sichtbar. Anschliessend kann der Dienst mit folgendem Befehl gestoppt und entfernt werden:

~~~powershell
docker compose -f docker-compose.yml down
Pop-Location
~~~

### Wichtige Compose-Kommandos

| Befehl | Funktion |
| --- | --- |
| docker compose config | Konfiguration auflösen und prüfen |
| docker compose up -d | Dienste im Hintergrund starten |
| docker compose up --build -d | Images bauen und Dienste starten |
| docker compose ps | Dienste und Status anzeigen |
| docker compose logs | Logs anzeigen |
| docker compose stop | Dienste stoppen |
| docker compose down | Container und Projektnetzwerk entfernen |
| docker compose up --watch | Entwicklungsänderungen überwachen |
| docker compose down -v | Zusätzlich die zugehörigen Named Volumes löschen (Datenverlust möglich) |

**Ergebnis der Repository-Prüfung:** Die sieben Dateien unter compose-demo und die Docker-Compose-Datei für die HTML-Website sind auf GitHub vorhanden. Der erfolgreiche Push ist bestätigt. Die tatsächliche lokale Ausführung, Browserausgabe und Redis-Zählerwerte wurden nicht erneut überprüft.

## 22. Auftrag 4.3 – Full-Stack-Setup mit Docker Compose (10.12.2026)

**Ziel:** Eine vollständige Anwendung aus Frontend, Backend und Datenbank mit Docker Compose orchestrieren. Die drei Services sollen zusammenarbeiten, über getrennte Netzwerke verbunden sein und Daten dauerhaft speichern.

### Ausgangslage und Umsetzung

Als Grundlage dient das [Beispiel-Repository docker-compose-sample](https://github.com/modul-i-ch-109/docker-compose-sample). Die bestehende Todo-Anwendung verwendet React mit Vite, Node.js mit Express und MongoDB mit Mongoose. Der Quellcode und die Dockerfiles wurden übernommen; die fehlende Compose-Datei wurde ergänzt. Das vollständige Projekt befindet sich unter [fullstack-uebung/](fullstack-uebung/). Die ursprüngliche MIT-Lizenz bleibt erhalten.

### Architektur und Datenfluss

~~~mermaid
flowchart LR
    B["Browser: localhost:3000"] -->|"127.0.0.1:3000 auf 3000"| F
    subgraph FN["frontend-net"]
        F["frontend: React / Vite, Port 3000"]
    end
    A["backend: Node.js / Express, Port 3000"]
    subgraph BN["backend-net"]
        M[("mongo: MongoDB 8.3.9, Port 27017")]
    end
    F <-->|"HTTP /api, backend:3000"| A
    A <-->|"MongoDB-Protokoll, mongo:27017"| M
    M <-->|"/data/db"| V[("Named Volume: mongo-data")]
~~~

Der Backend-Service gehört beiden Netzwerken an und verbindet die Anwendungsschichten auf API-Ebene. Frontend und MongoDB teilen kein Netzwerk.

| Service | Aufgabe | Netzwerk | Port im Container |
| --- | --- | --- | --- |
| frontend | Benutzeroberfläche anzeigen, Todo-Eingaben erfassen, API-Anfragen über Vite weiterleiten | frontend-net | 3000 |
| backend | HTTP-Anfragen verarbeiten, Anwendungslogik ausführen, Daten lesen und schreiben | frontend-net und backend-net | 3000 |
| mongo | Todo-Dokumente in MongoDB speichern | backend-net | 27017 |

1. Der Browser öffnet http://localhost:3000 und lädt die React-Anwendung.
2. React ruft die relativen API-Pfade /api und /api/todos auf.
3. Der Vite-Proxy leitet diese Anfragen an http://backend:3000 weiter.
4. Express verarbeitet die Anfragen. Mongoose verbindet sich über mongodb://mongo:27017/TodoApp mit MongoDB.
5. MongoDB speichert die Aufgaben in /data/db. Die Antworten gelangen über Backend und Frontend zum Browser zurück.

MongoDB ist eine dokumentenorientierte NoSQL-Datenbank. Daten werden in Collections als BSON-Dokumente gespeichert, die JSON-Objekten ähneln. Anders als beim Redis-Zähler der vorherigen Übung werden hier strukturierte Todo-Dokumente verwaltet.

### Tatsächliche Compose-Konfiguration

Datei: [fullstack-uebung/docker-compose/docker-compose.yml](fullstack-uebung/docker-compose/docker-compose.yml)

~~~yaml
services:
  mongo:
    image: mongo:8.3.9
    volumes:
      - mongo-data:/data/db
    networks:
      - backend-net

  backend:
    build:
      context: ..
      dockerfile: dockerfiles/Dockerfile.backend
    depends_on:
      - mongo
    networks:
      - backend-net
      - frontend-net

  frontend:
    build:
      context: ..
      dockerfile: dockerfiles/Dockerfile.frontend
    ports:
      - "127.0.0.1:3000:3000"
    depends_on:
      - backend
    networks:
      - frontend-net

volumes:
  mongo-data:

networks:
  backend-net:
    driver: bridge
  frontend-net:
    driver: bridge
~~~

| Eintrag | Bedeutung |
| --- | --- |
| image | Fertiges MongoDB-Image aus der Registry verwenden |
| build.context: .. | Übergeordneten Projektordner als Build-Kontext verwenden, da die Dockerfiles aus app/ kopieren |
| dockerfile | Pfad zum vorhandenen Dockerfile relativ zum Build-Kontext |
| depends_on | Startreihenfolge der Services festlegen, aber nicht deren Betriebsbereitschaft garantieren |
| ports | Nur den Frontend-Port an die Loopback-Adresse des Hosts binden |
| networks | Services gezielt mit Docker-Netzwerken verbinden |
| volumes | Named Volume für Daten ausserhalb des Container-Dateisystems |
| driver: bridge | Eigenes virtuelles Netzwerk auf dem Docker-Host |

Die Service-Namen mongo und backend stimmen mit der bestehenden Datenbank- und Vite-Konfiguration überein. Eine Änderung der Anwendung ist nicht notwendig. Laut Beispiel-README versucht das Backend die Datenbankverbindung bei einem Fehler erneut aufzubauen.

### Netzwerktrennung und Sicherheit

~~~mermaid
flowchart LR
    F["frontend"] --- N1["frontend-net"]
    N1 --- A["backend"]
    A --- N2["backend-net"]
    N2 --- M["mongo"]
~~~

| Verbindung | Erwartetes Ergebnis |
| --- | --- |
| Frontend → Backend | Möglich über frontend-net |
| Backend → MongoDB | Möglich über backend-net |
| Frontend → MongoDB | Keine direkte Verbindung über ein gemeinsames Docker-Netzwerk |
| Host-Browser → Frontend | Möglich über 127.0.0.1:3000 |
| Host → Backend / MongoDB | Keine direkt veröffentlichten Host-Ports |

Die beiden Container dürfen intern denselben Port 3000 nutzen, da sie jeweils eine eigene Netzwerkumgebung besitzen. Nur das Frontend veröffentlicht einen Port am Host. Durch die Bindung an 127.0.0.1 ist der veröffentlichte Port für lokale Zugriffe vorgesehen.

Die Netzwerktrennung reduziert unnötige direkte Verbindungen, ersetzt aber keine Authentifizierung, Autorisierung oder TLS. Laut Original-README verwendet die Anwendung Entwicklungsserver und besitzt keine Authentifizierung. Sie ist für lokale Lernzwecke, nicht für einen öffentlich erreichbaren Produktivbetrieb gedacht.

### Praktische Startbefehle in PowerShell

Voraussetzung: Rancher Desktop läuft mit Moby, Docker Compose ist verfügbar und Host-Port 3000 ist frei. Node.js und MongoDB müssen nicht separat auf Windows installiert werden.

Im Hauptordner M210:

~~~powershell
Push-Location fullstack-uebung/docker-compose
docker compose version
docker compose config
docker compose up -d --build
docker compose ps
Start-Process "http://localhost:3000"
~~~

Docker baut die beiden Anwendungsimages, bezieht das MongoDB-Image und erstellt die beiden Netzwerke sowie das Named Volume. Alternativ kann bei verfügbarer älterer CLI docker-compose up -d --build verwendet werden.

### Funktionsprüfung

- Im Browser eine Aufgabe wie M210 Full-Stack testen hinzufügen.
- Browser aktualisieren: Die Aufgabe sollte weiterhin angezeigt werden.
- Mit docker compose ps prüfen, ob alle drei Services laufen.
- Bei Fehlern docker compose logs backend, docker compose logs frontend oder docker compose logs mongo verwenden.

Optional kann die API über den veröffentlichten Frontend-Port abgefragt werden:

~~~powershell
Invoke-RestMethod "http://localhost:3000/api"
~~~

### Netzwerktests

~~~powershell
docker compose exec backend getent hosts mongo
docker compose exec frontend getent hosts backend
docker compose exec frontend getent hosts mongo
docker network ls
~~~

Bei den ersten beiden DNS-Abfragen wird eine IP-Adresse erwartet. Die dritte sollte keine IP-Adresse liefern, weil das Frontend nicht mit backend-net verbunden ist. Die DNS-Abfragen prüfen die Namensauflösung; die Todo-Funktionsprüfung testet zusätzlich den tatsächlichen Datenfluss.

### Persistenztest

1. Eine Todo-Aufgabe im Browser anlegen.
2. Alle Container und Projektnetzwerke entfernen:

~~~powershell
docker compose down
~~~

3. Die Umgebung erneut starten:

~~~powershell
docker compose up -d
docker compose ps
Start-Process "http://localhost:3000"
docker volume ls
~~~

4. Prüfen, ob die Aufgabe weiterhin vorhanden ist.

Das Named Volume mongo-data wird unter /data/db eingebunden. Bei einem normalen down bleibt das Volume erhalten, auch wenn der Datenbankcontainer entfernt wird. Docker ergänzt den Volume-Namen standardmässig um den Compose-Projektnamen.

**Achtung:** docker compose down -v würde auch das Datenbank-Volume entfernen und die gespeicherten Aufgaben löschen. Zum normalen Abschluss genügt:

~~~powershell
docker compose down
Pop-Location
~~~

### Versionshinweis und Fehlerbehebung

Der Auftrag verlangt mongo:8.3.9. Diese Version steht unverändert in der eingereichten Compose-Datei. Die mitgelieferte Original-README empfiehlt inzwischen mongo:8.3.17 und weist auf eine mögliche Kernel-Inkompatibilität älterer 8.3-Versionen hin. Sollte MongoDB unmittelbar nach dem Start ausfallen, zuerst die Logs prüfen und eine Versionsänderung mit der Kursleitung absprechen. Es wurde keine automatische Versionsänderung vorgenommen.

| Problem | Prüfung / Lösung |
| --- | --- |
| Port 3000 bereits belegt | docker ps; den eigenen belegenden Container stoppen oder nach Absprache Host-Port anpassen |
| Seite lädt, aber keine Todos | Backend-Logs und MongoDB-Verbindung prüfen |
| MongoDB beendet sich | docker compose logs mongo; Versionshinweis beachten |
| Änderungen am Code erscheinen nicht | docker compose up -d --build |
| Aufgaben verschwinden | Prüfen, ob dasselbe Compose-Projekt und Named Volume verwendet werden; down -v vermeiden |

### Ergebnis und Lerngewinn

Die Compose-Datei, beide Dockerfiles, der Frontend- und Backend-Quellcode sowie die Lizenz sind im M210-Repository vorhanden. Die Konfiguration entspricht den Anforderungen bezüglich Service-Namen, Build-Pfaden, Port-Mapping, Netzwerktrennung und Persistenz. Der Git-Push wurde überprüft.

Die tatsächlichen Containerzustände, Todo-Ausgabe, Netzwerktests und Persistenz nach einem Neustart wurden nicht erneut lokal geprüft. Die beschriebenen Testergebnisse sind erwartete Ergebnisse, keine erfundenen Messwerte.

**Merksatz:** Docker Compose verbindet mehrere Anwendungsschichten über eine deklarative Konfiguration. Dedizierte Netzwerke begrenzen direkte Verbindungen, und Named Volumes entkoppeln Daten vom Lebenszyklus einzelner Container.

## 23. Auftrag 5.1 – Die 12-Factor-App

Die zwölf Faktoren sind Richtlinien für wartbare und portable Cloud-Anwendungen. Im Gruppenauftrag wurden Faktor XI (Logs) und XII (Admin Processes) in einer kurzen Präsentation behandelt.

| Faktor | Kerngedanke |
| --- | --- |
| I Codebase | Eine versionierte Codebasis, mehrere Deployments |
| II Dependencies | Abhängigkeiten explizit deklarieren und isolieren |
| III Config | Konfiguration von Code trennen |
| IV Backing Services | Externe Dienste als austauschbare Ressourcen behandeln |
| V Build, Release, Run | Build, Release und Ausführung trennen |
| VI Processes | Zustandslose Prozesse, dauerhafte Daten in externen Diensten |
| VII Port Binding | Dienste über einen eigenen Port bereitstellen |
| VIII Concurrency | Durch zusätzliche Prozesse skalieren |
| IX Disposability | Schneller Start und kontrolliertes Beenden |
| X Dev/Prod Parity | Entwicklungs- und Produktionsumgebungen ähnlich halten |
| XI Logs | Logs als Ereignisstrom über stdout ausgeben |
| XII Admin Processes | Administrative Aufgaben als separate einmalige Prozesse ausführen |

**XI Logs:** Die Anwendung erzeugt Meldungen; die Laufzeitumgebung erfasst und verarbeitet sie. Docker Compose kann sie mit docker compose logs -f backend live anzeigen. Kubernetes und OpenShift stellen Logs über kubectl logs bzw. oc logs bereit. Grafana Loki ist ein Beispiel für eine zentrale Log-Sammlung.

**XII Admin Processes:** Ein Wartungsskript verwendet dieselbe Codeversion, Konfiguration und Abhängigkeiten wie die Anwendung, läuft jedoch separat und beendet sich nach Abschluss. Ein Beispiel wäre docker compose run --rm backend node cleanup.js, sofern das Skript existiert. In Kubernetes können Jobs solche Aufgaben übernehmen. Im M210-Beispiel wurde kein separates Cleanup-Skript eingerichtet.

Quellen: [Logs](https://12factor.net/logs), [Admin Processes](https://12factor.net/admin-processes).

## 24. OpenShift und Auftrag 6.3 – HTML-Deployment (11.12.2026)

### Einrichtung und Architektur

OpenShift erweitert Kubernetes unter anderem durch integrierte Routen und eine Web-Konsole. Die CLI oc wurde unter Windows im Benutzerverzeichnis installiert und über PATH verfügbar gemacht. Anmeldung und Projektauswahl erfolgen mit oc login, oc whoami und oc project. Der erfolgreiche Login und die Projektliste wurden im Terminal gezeigt. Für GHCR dient ein Docker-Registry-Secret mit einem Classic PAT (read:packages), das mit dem Default-ServiceAccount für Image-Pulls verknüpft wird. Für den lokalen Image-Push wird write:packages benötigt. Zugangsdaten werden nicht dokumentiert.

Die HTML-Seite aus Auftrag 3.4 wurde in [openshift-uebung](openshift-uebung/) übernommen. Der Nginx-Container nutzt ein unprivilegiertes Base-Image und Port 8080. Das Image wird gebaut, lokal getestet, über GHCR veröffentlicht und durch ein Deployment ausgeführt.

~~~mermaid
flowchart LR
    G["GHCR: Image v1"] --> P["Deployment / Nginx Pod"]
    B["Browser"] -->|"HTTPS"| R["Route"]
    R --> S["Service :8080"]
    S --> P
    C["ConfigMap"] -->|"subPath: umgebung.html"| P
~~~

- Deployment: gewünschte Anzahl der Pods, Container-Image und Health-Checks.
- Service: stabiler Netzwerkzugang zu den Pods.
- Route: externe HTTPS-Adresse; TLS-Terminierung am Router.
- ConfigMap: separate Konfiguration ohne Änderung des Images.
- Readiness-Probe: bestimmt, wann ein Pod Anfragen erhalten kann.
- Liveness-Probe: prüft, ob der Container weiter funktionsfähig ist.

### Praktische Befehle

~~~powershell
docker build -t ghcr.io/sp1kedcherryx0/html-openshift-app:v1 .
docker push ghcr.io/sp1kedcherryx0/html-openshift-app:v1
oc apply -f ./openshift
oc get pods
oc get routes
oc rollout status deployment/web-app
docker compose up -d --no-build
~~~

Die vollständigen Befehle, die Grundkonfiguration und die erweiterte Variante stehen in der [Projekt-README](openshift-uebung/README.md). Das Manifest-Verzeichnis ist bewusst von compose.yml getrennt, damit oc apply nicht die Compose-Datei verarbeitet.

### Vergleich und Experimente

| Thema | Docker Compose | OpenShift |
| --- | --- | --- |
| Zugriff | Host-Port 8080 | Service und HTTPS-Route |
| Konfiguration | Bind-Mount | ConfigMap |
| Skalierung | Fester Host-Port kollidiert bei mehreren Instanzen | Mehrere Pods hinter demselben Service |
| Neustart | restart: always | Deployment sorgt für Ersatz-Pods |
| Logs | docker compose logs | oc logs |
| Release | Neues Image bauen/pullen | Deployment aktualisieren, Rollback möglich |

| Experiment | Ergebnis / Nachweis |
| --- | --- |
| A Skalieren | Drei Pods, jeweils READY 1/1 und Running, durch Screenshot bestätigt. Genaue Request-Verteilung nicht vorliegend. |
| B Pod löschen | Datei im alten Pod erstellt, Pod gelöscht, neuer Pod automatisch gestartet. Screenshot belegt den Ersatz; abschliessender Dateitest laut Rückmeldung durchgeführt. |
| C Logs | Laut Rückmeldung abgeschlossen. Konkrete Log-Ausgaben nicht vorliegend. |
| D Fehlerhaftes Release | Laut Rückmeldung abgeschlossen. Image-Pull-Fehler und Rollback sind die erwarteten Mechanismen; Detailausgaben fehlen. |
| E Desired State | Laut Rückmeldung abgeschlossen. Erwartung: apply setzt spec.replicas wieder auf 1; endgültige Ausgabe nicht vorliegend. |

### Fehlerbehebung und Lernergebnis

- Fehlender Punkt bei docker build: Der Build-Kontext fehlte. Mit dem Punkt wurde das Image erfolgreich gebaut.
- GHCR: Nach einem abgelehnten Login funktionierte die erneute Authentifizierung. Ein erster Push endete trotz hochgeladener Layer mit denied. Danach wurde der Upload für linux/amd64 als Lösungsversuch empfohlen; der Manifest-Abruf und Online-Zugriff wurden als erfolgreich gemeldet. Die exakte Fehlerursache wurde nicht abschliessend nachgewiesen.
- ConfigMap: apiVersion muss v1 bleiben. Nach der Korrektur wurde die ConfigMap erfolgreich angewendet. Eine CPU/RAM-Fair-Use-Warnung war kein Fehler. Bei einem subPath-Mount wird die geänderte Datei erst in neu gestarteten Pods sichtbar; das Experiment wurde laut Rückmeldung abgeschlossen.
- Pod-Ersatz: Ein leerer Pod-Name führte beim ersten oc exec zu einem Fehler. Der Name des neu entstandenen Pods wurde anhand der Liste ermittelt.

**Fazit:** Das gleiche Container-Image kann lokal und in OpenShift betrieben werden. OpenShift ermöglicht deklarative Orchestrierung, horizontale Skalierung, zentral zugängliche Logs und Rollbacks. Der Auftrag veranschaulicht insbesondere die Faktoren Config, Build/Release/Run, Processes, Port Binding, Concurrency, Disposability, Dev/Prod Parity und Logs. Die vollständige 12-Factor-Matrix ist in der Projekt-README enthalten. Automatisierte CI/CD würde insbesondere Faktor V unterstützen.

**Status:** Alle praktischen Teile und Experimente laut Lernenden abgeschlossen. Der Build, die ConfigMap-Anwendung und der Pod-Ersatz sind zusätzlich anhand von Terminalausgaben belegt. Nicht vorliegende Detailausgaben werden nicht als gemessen ausgegeben.

## 25. Auftrag 6.4 – APPUiO Tech Labs (11.12.2026)

### Ziel und Ausgangslage

Die drei Pflicht-Labs der offiziellen APPUiO Tech Labs vertiefen das Deployment fertiger Container-Images, die externe Erreichbarkeit über Routen, horizontale Skalierung, Readiness Probes und Self-Healing. Die Labs wurden in PowerShell mit der bereits installierten OpenShift CLI und Rancher Desktop durchgeführt.

Abweichend von den separaten Projekten in der Originalvorlage wurde das vorhandene Kursprojekt verwendet. Die Anwendungen example-spring-boot und appuio-php-docker wurden separat von web-app aus Auftrag 6.3 erstellt. Für die Images wurde ausdrücklich die integrierte APPUiO Container Registry statt GHCR verwendet.

### 25.1 Registry-Anbindung und Image-Übertragung

~~~powershell
$registry = "registry.exoscale-ch-gva-2-0.appuio.cloud"
$project = "264831-smekonor1"
oc project $project
oc whoami -t | docker login $registry -u (oc whoami) --password-stdin
~~~

Der OpenShift-Token wird über die Standard-Eingabe an Docker übergeben. Es ist kein GitHub-PAT erforderlich. Der Token selbst gehört weder in die Lerndokumentation noch in Git.

~~~mermaid
flowchart LR
    Q["Quay / Docker Hub"] -->|"docker pull"| D["Docker lokal"]
    D -->|"docker tag + push"| R["Integrierte APPUiO Registry"]
    R --> I["ImageStreamTag"]
    I --> DC["DeploymentConfig"]
    DC --> RC["ReplicationController"]
    RC --> P["Pods"]
    B["Browser"] --> T["Route"]
    T --> S["Service"]
    S --> P
~~~

| Begriff | Bedeutung |
| --- | --- |
| Registry | Speichert Container-Images und ihre Tags |
| ImageStream | OpenShift-Objekt zur Verwaltung von Image-Referenzen und Versionen |
| DeploymentConfig | Älterer OpenShift-Workloadtyp für Deployments und Trigger |
| ReplicationController | Sorgt für die gewünschte Anzahl an Pods |
| Service | Stellt einen stabilen internen Netzwerkzugang bereit |
| Route | Macht einen Service über einen Hostnamen extern erreichbar |

### 25.2 Lab 04 – Deploy Docker Image

Die Spring-Boot-Beispielanwendung wurde aus Quay heruntergeladen und in die eigene APPUiO Registry übertragen.

~~~powershell
docker pull quay.io/appuio/example-spring-boot:latest
docker tag quay.io/appuio/example-spring-boot:latest "$registry/$project/example-spring-boot:latest"
docker push --platform linux/amd64 "$registry/$project/example-spring-boot:latest"
oc get istag
oc new-app --image-stream=example-spring-boot:latest --name=example-spring-boot --as-deployment-config
oc get pods -w
~~~

Mit Ctrl+C wird die Live-Anzeige beendet. Weitere Ressourcen lassen sich so untersuchen:

~~~powershell
oc get svc
oc get dc
oc get is
oc describe service example-spring-boot
oc get dc example-spring-boot -o yaml
~~~

**Bestätigtes Ergebnis:** Der Image-Push meldete einen Digest für latest. Anschliessend wurden DeploymentConfig und Service erstellt. Die CLI zeigte die Service-Ports 8080, 8443 und 9000. Der Spring-Boot-Pod example-spring-boot-1-75kxc erreichte READY 1/1 und Running, der Deployment-Hilfspod den Status Completed.

### 25.3 Lab 05 – Create Route

~~~powershell
oc expose service example-spring-boot --port=8080-tcp
oc create route edge example-spring-boot-secure --service=example-spring-boot --port=8080-tcp
oc get routes
$springHost = oc get route example-spring-boot-secure -o jsonpath='{.spec.host}'
Start-Process "https://$springHost/"
~~~

Die erste Route verwendet HTTP, die zweite HTTPS mit Edge-TLS-Terminierung am Router. Der interne Service leitet die Anfragen auf die Anwendung weiter.

~~~mermaid
flowchart LR
    B["Browser"] -->|"HTTP / HTTPS"| R["Route / Router"]
    R --> S["Service :8080"]
    S --> P["Spring Boot Pod"]
~~~

**Bestätigtes Ergebnis:** Beide Routen wurden erfolgreich erstellt. Die HTTPS-Webseite war im Browser erreichbar. Zwei Say-Hello-Einträge mit den IDs 1 und 2 wurden angezeigt; beide stammten vom laufenden Spring-Boot-Pod. Eine externe Datenbank oder persistente Speicherung wurde in diesem Pflicht-Lab nicht eingerichtet oder getestet.

### 25.4 Lab 06 – Scale

Für den Skalierungstest wurde eine separate PHP-Beispielanwendung aus den Tech Labs verwendet.

~~~powershell
docker pull appuio/example-php-docker-helloworld:latest
docker tag appuio/example-php-docker-helloworld:latest "$registry/$project/appuio-php-docker:latest"
docker push --platform linux/amd64 "$registry/$project/appuio-php-docker:latest"
oc new-app --image-stream=appuio-php-docker:latest --name=appuio-php-docker --as-deployment-config
oc expose service appuio-php-docker --port=8080-tcp
oc scale dc/appuio-php-docker --replicas=3
oc get pods
oc get rc
oc describe svc appuio-php-docker
~~~

**Bestätigtes Ergebnis:** Drei PHP-Pods waren gleichzeitig bereit (1/1, Running, 0 Restarts):

| Pod | READY | STATUS | RESTARTS |
| --- | --- | --- | --- |
| appuio-php-docker-1-2gxkg | 1/1 | Running | 0 |
| appuio-php-docker-1-dq5h6 | 1/1 | Running | 0 |
| appuio-php-docker-1-qcfrn | 1/1 | Running | 0 |

Die Anwendung wurde über die Route fortlaufend abgefragt. Dazu lief in einem zweiten PowerShell-Terminal folgende Schleife:

~~~powershell
$phpHost = oc get route appuio-php-docker -o jsonpath='{.spec.host}'
while ($true) {
    Start-Sleep -Seconds 1
    Invoke-RestMethod "http://$phpHost/pod/"
}
~~~

Alle drei oben genannten Pod-Namen erschienen in den Antworten. Damit wurde die Verteilung der Anfragen über mehrere Instanzen tatsächlich nachgewiesen. Eine gleichmässige Verteilung oder bestimmte Antwortzeit wurde nicht gemessen.

~~~mermaid
flowchart TD
    B["HTTP-Anfragen"] --> R["Route"]
    R --> S["Service :8080"]
    S --> P1["PHP Pod 1"]
    S --> P2["PHP Pod 2"]
    S --> P3["PHP Pod 3"]
~~~

Im ersten Terminal wurde wieder auf eine Instanz reduziert und ein neues Deployment ausgelöst:

~~~powershell
oc scale dc/appuio-php-docker --replicas=1
oc rollout latest dc/appuio-php-docker
~~~

### 25.5 Readiness Probe und Rollout

Eine Readiness Probe prüft, ob ein Container bereit ist, Anfragen zu empfangen. Nicht bereite Pods werden nicht als reguläre Service-Endpunkte für den Verkehr verwendet. Eine Liveness Probe prüft dagegen, ob ein Container neu gestartet werden muss. In dieser Übung wurde die Readiness Probe eingerichtet, nicht zusätzlich eine Liveness Probe.

~~~powershell
oc set probe dc/appuio-php-docker --readiness --get-url=http://:8080/health --initial-delay-seconds=10
oc rollout status dc/appuio-php-docker
oc rollout latest dc/appuio-php-docker
~~~

Die Probe verwendet den HTTP-Endpunkt /health auf Port 8080 und eine Startverzögerung von zehn Sekunden. Die Terminalausgabe bestätigte probes updated sowie einen erfolgreich abgeschlossenen Rollout des ReplicationControllers appuio-php-docker-3. Ein weiterer Rollout wurde ausgelöst.

Während der fortlaufenden HTTP-Abfragen erschien mindestens eine rote Invoke-RestMethod-Fehlerausgabe. Der genaue HTTP-Status und die Zuordnung zum Rollout vor oder nach Einrichtung der Probe bzw. zum Löschen des Pods sind aus den vorliegenden Screenshots nicht eindeutig ablesbar. Vollständige Unterbruchsfreiheit wird deshalb nicht behauptet.

### 25.6 Self-Healing und Abschlusskontrolle

Die Live-Abfrage wurde mit Ctrl+C beendet. Der PHP-Pod wurde gezielt über das Label seiner DeploymentConfig gelöscht. Achtung: Der Befehl betrifft alle Pods mit diesem Label im ausgewählten Projekt; für diese Übung war die Anwendung zuvor auf eine Instanz reduziert worden.

~~~powershell
oc delete pods -l deploymentconfig=appuio-php-docker
oc get pods -w
# Ctrl+C beendet die Anzeige.
oc get pods -l deploymentconfig=appuio-php-docker
$phpHost = oc get route appuio-php-docker -o jsonpath='{.spec.host}'
Invoke-RestMethod "http://$phpHost/pod/"
~~~

**Bestätigtes Ergebnis:** Der zuvor laufende Pod appuio-php-docker-4-4xqkh wurde gelöscht. In der Live-Anzeige erschien der neue Pod appuio-php-docker-4-f56xm mit READY 1/1 und Running. Der alte Pod wechselte während seiner Entfernung über Terminating zu Error; die abschliessende Kontrolle zeigte nur noch den neuen PHP-Pod mit READY 1/1, Running, 0 Restarts und AGE 91s. Die HTTP-Abfrage antwortete mit POD: appuio-php-docker-4-f56xm.

Das zeigt den gewünschten Zustand (eine Instanz) und Self-Healing: OpenShift ersetzt einen gelöschten Pod automatisch. Dies ist keine Garantie, dass bei nur einer Instanz jede Anfrage während des Austauschs erfolgreich bleibt.

### 25.7 Fehlerbehebung

| Beobachtung | Erklärung und Lösung |
| --- | --- |
| Registry-Push: HTTP 500 Internal Server Error beim HEAD-Request auf das Manifest | Die Layer waren bereits übertragen, das Manifest aber noch nicht erfolgreich veröffentlicht. Der Push mit docker push --platform linux/amd64 war anschliessend erfolgreich und gab einen Digest aus. |
| oc new-app: unable to locate any images in image streams | Nach dem fehlgeschlagenen Push war das erwartete ImageStreamTag noch nicht verfügbar. Erst den Push abschliessen, dann erneut deployen. |
| Info-Meldung bei --platform | Nur das Manifest für linux/amd64 wird übertragen; andere Plattformen und zusätzliche Attestierungen werden nicht mitveröffentlicht. |
| DeploymentConfig deprecated | Das Original-Lab nutzt einen älteren OpenShift-Ressourcentyp. Die Befehle funktionierten dennoch. Für neue Anwendungen sind Kubernetes Deployments vorzuziehen. |
| CPU/RAM-Fair-Use-Warnung | Hinweis des Anbieters auf Ressourcenverhältnis und mögliche Kosten, kein Deployment-Abbruch. |
| Invoke-RestMethod-Fehler während des Experiments | Vorübergehende Nichterreichbarkeit beobachtet; genaue Ursache und HTTP-Code nicht belegt. Nach dem Pod-Ersatz war die Anwendung wieder erreichbar. |
| Error bei entferntem Pod | Der alte Pod befand sich im Löschvorgang. Entscheidend ist der danach bestätigte gesunde Ersatz-Pod. |

Der erste Push wurde durch den Plattform-spezifischen Push gelöst. Die genaue serverinterne Ursache des HTTP-500-Fehlers wurde nicht ermittelt. Ein manuell angelegter ImageStream war nach dem erfolgreichen Wiederholungsversuch nicht erforderlich.

### 25.8 Bezug zu den 12-Factor-Prinzipien

| Faktor | Bezug zur Übung |
| --- | --- |
| V Build, Release, Run | Fertige Images über die integrierte Registry bereitstellen und Rollouts auslösen |
| VII Port Binding | Service-Port 8080 und externe Route |
| VIII Concurrency | Drei PHP-Pods und Verteilung von HTTP-Anfragen |
| IX Disposability | Readiness Probe, Rollout und automatischer Pod-Ersatz |

### 25.9 Abschluss und Ressourcen

| Pflichtübung | Ergebnis |
| --- | --- |
| Lab 04 – Deploy Docker Image | Abgeschlossen und anhand der Terminalausgaben belegt |
| Lab 05 – Create Route | Abgeschlossen und anhand der Webseite belegt |
| Lab 06 – Scale | Drei bereite Pods, Antworten aller drei Pods, Probe, Rollout und Self-Healing belegt |
| Letzte Erreichbarkeitskontrolle | Erfolgreiche HTTP-Antwort vom neuen Pod |
| Lab 09 – Database | Freiwillige Bonusübung; nicht durchgeführt bzw. nicht als abgeschlossen belegt |
| Lab 10 – Persistent Storage | Freiwillige Bonusübung; nicht durchgeführt bzw. nicht als abgeschlossen belegt |

Bei Nichtgebrauch können die beiden Lab-Anwendungen nach Rücksprache mit der Kursleitung auf null Instanzen skaliert werden, um Ressourcen zu sparen. Dabei gehen flüchtige Anwendungsdaten möglicherweise verloren. Die Konfigurationen bleiben bestehen.

~~~powershell
# Optional, nur wenn die Lab-Anwendungen nicht mehr benötigt werden:
oc scale dc/appuio-php-docker --replicas=0
oc scale dc/example-spring-boot --replicas=0
~~~

**Lerngewinn:** Fertige Images können in der integrierten OpenShift Registry verwaltet und über ImageStreams deployt werden. Services und Routen trennen den Netzwerkzugang von einzelnen Pods. Horizontale Skalierung verteilt Anfragen, Readiness Probes prüfen die Bereitschaft und Self-Healing stellt den gewünschten Zustand wieder her.

**Nachweise:** Die Ergebnisse sind anhand der bereitgestellten Terminal- und Browser-Screenshots dokumentiert. Die Umgebung wurde nicht unabhängig erneut abgefragt. Die optionalen Datenbank- und Persistenz-Labs sind nicht Bestandteil der bestätigten Pflichtübungen.

Quellen: [Lab 04](https://github.com/appuio/techlab/blob/lab-4/labs/04_deploy_dockerimage.md), [Lab 05](https://github.com/appuio/techlab/blob/lab-4/labs/05_create_route.md), [Lab 06](https://github.com/appuio/techlab/blob/lab-4/labs/06_scale.md), [APPUiO Container Registry](https://docs.appuio.cloud/user/how-to/use-integrated-registry.html).

## 26. Auftrag 7.1 – Quotes App auf APPUiO (11.12.2026)

### 26.1 Ziel und Vorbereitung

Für diesen Auftrag wurde Option B (bestehendes APPUiO-Kursprojekt) gewählt. Ziel ist es, eine Anwendung mit mehreren Komponenten, Deployments, Services, Routen, ConfigMaps, Secrets und persistentem Speicher zu betreiben. Die ursprüngliche Python-API liefert fest hinterlegte Zitate (V1). V2 verwendet die MariaDB-Datenbank. Die Original-Repositories wurden separat im Benutzerverzeichnis geklont, nicht in M210 kopiert. Die früheren Anwendungen aus 6.3 und 6.4 blieben bestehen.

~~~powershell
oc project 264831-smekonor1
oc whoami
cd $HOME
New-Item -ItemType Directory -Path quotes-uebung -Force | Out-Null
cd quotes-uebung
git clone https://github.com/redhat-developer-demos/qotd-python.git
git clone https://github.com/redhat-developer-demos/quotesweb.git
git clone https://github.com/redhat-developer-demos/quotemysql.git
~~~

Die Web Console unter Developer → Topology zeigt die Workloads und ihren Zustand. Der OpenShift-Login und die Projektauswahl waren bereits erfolgreich. Die Warnung zur zeitweise deaktivierten TemplateInstance-Erstellung verhinderte die verwendeten Deployments, Services und Routen nicht.

### 26.2 Architektur und Ressourcen

~~~mermaid
flowchart LR
    B["Browser / React im Browser"] -->|"HTTPS"| WR["Route quotesweb"]
    WR --> WS["Service :3000"]
    WS --> W["React-Frontend"]
    B -->|"HTTPS /quotes/random"| QR["Route quotes"]
    QR --> QS["Service :10000"]
    QS --> Q1["Python Pod 1"]
    QS --> Q2["Python Pod 2"]
    QS --> Q3["Python Pod 3"]
    Q1 --> MS["MySQL Service :3306"]
    Q2 --> MS
    Q3 --> MS
    MS --> M["MariaDB Pod"]
    M --> V[("PVC mysqlvolume · 5 GiB")]
    C["ConfigMap quotes-config"] -.-> Q1
    C -.-> Q2
    C -.-> Q3
    K["Secret mysqlpassword"] -.-> M
~~~

| Ressource | Funktion |
| --- | --- |
| Deployment quotes | Python-API, zunächst V1, danach V2, am Ende drei Instanzen |
| Service quotes | Interner stabiler Zugang auf Port 10000 |
| Deployment quotesweb | React-Frontend, eine Instanz |
| Service quotesweb | Interner Zugang auf Port 3000 |
| Routes quotes / quotesweb | HTTPS-Zugriff von aussen, Edge-TLS und Redirect |
| Deployment mysql | MariaDB, eine Instanz |
| Service mysql | Datenbankzugriff innerhalb des Clusters auf Port 3306 |
| ConfigMap quotes-config | DB_SERVICE_NAME=mysql als Umgebungsvariable des Backends |
| Secret mysqlpassword | MYSQL_ROOT_PASSWORD via secretKeyRef für MariaDB |
| PVC mysqlvolume | 5 GiB persistenter Datenbankspeicher, ReadWriteOnce, Mount /var/lib/mysql |

Der Browser lädt die React-Oberfläche und ruft danach direkt die öffentliche API-Route auf. Der React-Container ist deshalb nicht selbst der API-Proxy. Die Datenbank besitzt keine öffentliche Route. Die ConfigMap ist als Umgebungsvariable eingebunden; die tatsächliche Verwendung durch den unveränderten V2-Code wurde nicht unabhängig nachgewiesen.

### 26.3 Backend V1 und Frontend deployen

~~~powershell
cd "$HOME\quotes-uebung\qotd-python\k8s"
oc apply -f quotes-deployment.yaml
oc apply -f service.yaml
oc create route edge quotes --service=quotes --port=10000-tcp --insecure-policy=Redirect
oc rollout status deployment/quotes
$quotesHost = oc get route quotes -o jsonpath='{.spec.host}'
Invoke-RestMethod "https://$quotesHost/quotes/random"
~~~

Der Original-Deployment-Manifest verwendet quay.io/rhdevelopers/quotes:v1 und Container-Port 10000. Die erfolgreiche JSON-Ausgabe unter /quotes bestätigte, dass die API über HTTPS erreichbar war.

~~~powershell
cd "$HOME\quotes-uebung\quotesweb\k8s"
oc apply -f quotesweb-deployment.yaml
oc apply -f quotesweb-service.yaml
oc create route edge quotesweb --service=quotesweb --port=3000-tcp --insecure-policy=Redirect
oc rollout status deployment/quotesweb
$webHost = oc get route quotesweb -o jsonpath='{.spec.host}'
Start-Process "https://$webHost/"
"https://$quotesHost/quotes/random" | Set-Clipboard
~~~

Im React-Frontend die kopierte URL in das Textfeld einfügen und Start anklicken. Der geprüfte Frontend-Code erwartet ein einzelnes JSON-Objekt mit id, quotation, author und hostname und ruft den Endpunkt ungefähr alle zwei Sekunden erneut auf.

| API-Endpunkt | Funktion |
| --- | --- |
| /quotes | Liste aller Zitate |
| /quotes/random | Einzelnes zufälliges Zitat |

**Fehlerbehebung:** Zuerst war im Frontend /quotes statt /quotes/random eingetragen. Die Liste passt nicht zu den erwarteten Eigenschaften des einzelnen Objekts. Nach Korrektur der URL ist kein erneuter Build nötig. Die Frontend-URL quotesweb ist nicht die Backend-URL quotes.

### 26.4 Skalierung

~~~powershell
oc scale deployment/quotes --replicas=3
oc get pods -l app=quotes
oc get svc quotes
~~~

Das Deployment verwaltet über seinen ReplicaSet die drei gewünschten Pods. Der Service bietet einen gemeinsamen Netzwerkzugang. Der Hostname in den API-Antworten gibt an, welcher Pod geantwortet hat. In den Screenshots antworteten mindestens die Pods mit den Endungen vh5c9 und bjh8v; eine gleichmässige Verteilung über alle drei wurde nicht gemessen. Routen können Session-Affinität verwenden.

### 26.5 MariaDB, Secret und PVC

~~~powershell
cd "$HOME\quotes-uebung\quotemysql"
oc apply -f mysqlvolume.yaml
oc apply -f mysql-secret.yaml
oc apply -f mysql-deployment.yaml
oc apply -f mysql-service.yaml
oc rollout status deployment/mysql
oc get pvc
oc get secret mysqlpassword
$dbPod = oc get pods -l app=mysql -o jsonpath='{.items[0].metadata.name}'
oc cp ./create_database.sh "${dbPod}:/tmp/create_database.sh"
oc cp ./create_database_quotesdb.sql "${dbPod}:/tmp/create_database_quotesdb.sql"
oc cp ./create_tables.sh "${dbPod}:/tmp/create_tables.sh"
oc cp ./create_table_quotes.sql "${dbPod}:/tmp/create_table_quotes.sql"
oc exec deployment/mysql -- bash /tmp/create_database.sh
oc exec deployment/mysql -- bash /tmp/create_tables.sh
~~~

Die Vorlage bindet das Volume unter /var/lib/mysql ein und referenziert den Schlüssel password des Secrets mysqlpassword für MYSQL_ROOT_PASSWORD. Die Original-Shellskripte verwenden ein bekanntes Demo-Passwort. Es wird hier nicht wiedergegeben. Keine echten Zugangsdaten committen; diese alte Anwendung ist nur für die Lernumgebung vorgesehen. Das Vorlagen-Image mariadb ist nicht auf eine feste Version gepinnt. Das getestete Setup funktionierte, eine identische künftige Image-Version ist nicht garantiert.

Die Datenbank quotesdb und Tabelle quotes existierten. Der Pod war Running, der Service ClusterIP mit Port 3306, der PVC Bound mit 5 GiB, ReadWriteOnce und StorageClass rbd-storagepool-cluster.

Die ursprüngliche Importvariante mit der CSV und den mitgelieferten Skripten wurde versucht; die spätere Kontrolle zeigte aber 0 Zeilen. Der genaue Grund für den ersten fehlgeschlagenen Import ist nicht separat belegt. Das folgende Vorgehen dokumentiert die ursprüngliche Methode als Referenz, nicht als bestätigte Lösung:

~~~powershell
$dbPod = oc get pods -l app=mysql -o jsonpath='{.items[0].metadata.name}'
oc cp ./quotes.csv "${dbPod}:/tmp/quotes.csv"
oc cp ./populate_table_quotes_POWERSHELL.sql "${dbPod}:/tmp/populate_table_quotes_POWERSHELL.sql"
oc cp ./populate_tables_POWERSHELL.sh "${dbPod}:/tmp/populate_tables_POWERSHELL.sh"
oc exec deployment/mysql -- bash /tmp/populate_tables_POWERSHELL.sh
~~~

### 26.6 ConfigMap und Wechsel auf V2

~~~powershell
oc create configmap quotes-config --from-literal=DB_SERVICE_NAME=mysql
oc set env deployment/quotes --from=configmap/quotes-config
oc get configmap quotes-config
oc set image deployment/quotes quotes=quay.io/donschenck/quotes:v2
oc rollout status deployment/quotes
$quotesHost = oc get route quotes -o jsonpath='{.spec.host}'
Invoke-RestMethod "https://$quotesHost/quotes/random"
~~~

Die ConfigMap wurde erstellt (DATA 1) und mit oc set env in das Deployment eingebunden. Der Wechsel auf quay.io/donschenck/quotes:v2 führte zu einem erfolgreichen Rollout mit drei Replicas. Im ersten API-Test trat trotzdem HTTP 500 auf. Ein erfolgreicher Rollout allein beweist nicht, dass alle Anwendungsfunktionen korrekt arbeiten.

Diagnose:

~~~powershell
oc logs deployment/quotes --tail=60
oc get pods -l app=mysql
oc get svc mysql
oc get pvc
oc exec deployment/mysql -- sh -c 'mariadb -uroot -p"$MYSQL_ROOT_PASSWORD" -e "SELECT COUNT(*) FROM quotesdb.quotes;"'
~~~

Der Traceback zeigte ValueError: empty range for randrange() (0, 0, 0). In der Funktion getRandom versuchte das Backend, aus einer Ergebnismenge mit 0 Zeilen eine zufällige Zeile zu wählen. COUNT(*) bestätigte den leeren Tabelleninhalt. Somit war nicht der Rollout das Problem, sondern die fehlende Datenbasis.

### 26.7 Erfolgreicher SQL-Import mit PowerShell

Ein erneuter LOAD DATA LOCAL INFILE-Befehl scheiterte zunächst an falsch verschachtelten Anführungszeichen im PowerShell-Parser. Der SQL-Befehl wurde nicht ausgeführt; die Anzahl blieb 0. Die erfolgreiche Alternative las die lokale Original-CSV mit Import-Csv, wandelte die Textspalten in UTF-8-Hexwerte um und übertrug einzelne INSERT-Anweisungen über die Standard-Eingabe direkt an den MariaDB-Client im Pod.

~~~powershell
cd "$HOME\quotes-uebung\quotemysql"
$rows = Import-Csv ./quotes.csv -Delimiter '|' -Header id,quotation,author
$sql = foreach ($row in $rows) {
    $q = [Convert]::ToHexString([Text.Encoding]::UTF8.GetBytes($row.quotation))
    $a = [Convert]::ToHexString([Text.Encoding]::UTF8.GetBytes($row.author))
    "INSERT INTO quotesdb.quotes (Id, quotation, author) VALUES ($([int]$row.id), 0x$q, 0x$a);"
}
$sql | oc exec -i deployment/mysql -- sh -c 'mariadb -uroot -p"$MYSQL_ROOT_PASSWORD" quotesdb'
oc exec deployment/mysql -- sh -c 'mariadb -uroot -p"$MYSQL_ROOT_PASSWORD" -e "SELECT COUNT(*) FROM quotesdb.quotes;"'
~~~

Die CSV enthält 16 Datensätze und keine Kopfzeile. Die Spalten werden beim Einlesen mit id, quotation, author benannt. Die numerische ID wird als Integer interpretiert; Hexwerte vermeiden Konflikte mit Apostrophen, Anführungszeichen und Sonderzeichen in Zitaten. Die Umgebungsvariable MYSQL_ROOT_PASSWORD wird im Container ausgewertet, nicht in PowerShell. Der erfolgreiche Import setzt die existierende leere Tabelle und PowerShell 7 mit der verwendeten .NET-Funktion voraus. Nicht blind wiederholen, da Id ein Primärschlüssel ist.

Bestätigte Ausgabe:

~~~text
COUNT(*)
16
~~~

Danach lieferte die V2-API wieder ein zufälliges Zitat (unter anderem ID 12), und das Frontend zeigte ein Zitat mit ID 9 und Hostname des Backend-Pods an.

~~~powershell
$quotesHost = oc get route quotes -o jsonpath='{.spec.host}'
Invoke-RestMethod "https://$quotesHost/quotes/random"
$webHost = oc get route quotesweb -o jsonpath='{.spec.host}'
Start-Process "https://$webHost/"
"https://$quotesHost/quotes/random" | Set-Clipboard
~~~

Die Ursache wurde ohne Neustart und ohne Löschen der Datenbank behoben.

### 26.8 Self-Healing und Persistenz

~~~powershell
$dbPod = oc get pods -l app=mysql -o jsonpath='{.items[0].metadata.name}'
oc delete pod $dbPod
oc get pods -w
# Ctrl+C, sobald der neue MySQL-Pod bereit ist.
oc exec deployment/mysql -- sh -c 'mariadb -uroot -p"$MYSQL_ROOT_PASSWORD" -e "SELECT COUNT(*) FROM quotesdb.quotes;"'
$quotesHost = oc get route quotes -o jsonpath='{.spec.host}'
Invoke-RestMethod "https://$quotesHost/quotes/random"
oc get route quotes quotesweb -o custom-columns=NAME:.metadata.name,TLS:.spec.tls.termination,REDIRECT:.spec.tls.insecureEdgeTerminationPolicy
~~~

Vor dem Test waren 16 Zitate in MariaDB vorhanden. Der alte Datenbank-Pod mysql-b446f877-w9gpl wurde gezielt gelöscht. OpenShift erstellte mysql-b446f877-62v4q als Ersatz, der im Screenshot nach fünf Sekunden READY 1/1 und Running mit 0 Restarts anzeigte. COUNT(*) lieferte erneut 16. Die API gab danach ein Zitat mit ID 3 zurück.

~~~mermaid
flowchart LR
    A["Alter MariaDB Pod"] --> V[("PVC · 16 Zitate")]
    A -->|"oc delete pod"| X["Pod gelöscht"]
    X --> D["Deployment erstellt Ersatz"]
    D --> N["Neuer MariaDB Pod"]
    V -->|"Wieder eingebunden"| N
    N --> T["COUNT(*) = 16"]
~~~

Der Datenträger blieb beim Austausch des Pods erhalten. Der Test belegt Persistenz über den Pod-Lebenszyklus hinweg, nicht die Wiederherstellung nach Löschen des PVC oder einen getesteten Backup-/Restore-Prozess.

### 26.9 TLS-Konfiguration

Die beiden Original-Routen wurden nicht unverschlüsselt angewendet, sondern per oc create route edge mit --insecure-policy=Redirect erstellt. Damit entspricht die Konfiguration der APPUiO-Vorgabe. Der relevante YAML-Ausschnitt für beide Routen lautet:

~~~yaml
spec:
  tls:
    termination: edge
    insecureEdgeTerminationPolicy: Redirect
~~~

Bei Edge-TLS wird die TLS-Verbindung am OpenShift-Router beendet. Die interne Weiterleitung zum Service ist nicht automatisch zusätzlich TLS-verschlüsselt. Die Redirect-Einstellung veranlasst den Router, HTTP-Anfragen auf HTTPS umzuleiten.

~~~powershell
oc get route quotes quotesweb -o custom-columns=NAME:.metadata.name,TLS:.spec.tls.termination,REDIRECT:.spec.tls.insecureEdgeTerminationPolicy
~~~

Bestätigte Ausgabe:

~~~text
NAME        TLS    REDIRECT
quotes      edge   Redirect
quotesweb   edge   Redirect
~~~

Die Einstellungen und der HTTPS-Zugriff sind durch die Screenshots bestätigt. Ein separater HTTP-Status-Test für die Weiterleitung wurde nicht dokumentiert.

### 26.10 Fehlerbehebung und Ergebnisse

| Beobachtung | Erklärung und Behebung |
| --- | --- |
| cd quotes-uebungz | Tippfehler; korrekt ist quotes-uebung |
| Frontend bleibt leer | Backend-URL mit /quotes/random statt /quotes verwenden |
| V2 liefert HTTP 500 | Leere Tabelle; COUNT(*) und Backend-Traceback bestätigten die Ursache |
| PowerShell ParserError beim SQL-Import | Verschachtelte Shell-Anführungszeichen; stattdessen Import-Csv und SQL-INSERT über stdin |
| CPU/RAM-Fair-Use-Warnung | Hinweis auf Ressourcenverhältnis und mögliche Kosten, kein Abbruch |
| Pod-Austausch | Neuer Datenbank-Pod startet; PVC enthält weiterhin 16 Zitate |

| Test | Bestätigtes Ergebnis |
| --- | --- |
| Backend V1 | JSON-Liste mit Zitaten über die HTTPS-Route |
| Frontend | React-Oberfläche zeigt ein zufälliges Zitat aus V2 |
| ConfigMap | quotes-config erstellt, DATA 1, Deployment aktualisiert |
| Backend V2 | Rollout abgeschlossen; 3 Pods READY 1/1, Running, 0 Restarts |
| Datenbank | MariaDB READY 1/1, Running; Service mysql auf Port 3306 |
| Speicher | mysqlvolume Bound, 5 GiB, ReadWriteOnce |
| SQL-Import | COUNT(*) stieg von 0 auf 16 |
| Self-Healing | Alter Datenbank-Pod gelöscht, neuer Pod READY 1/1, Running, 0 Restarts |
| Persistenz | 16 Zitate vor und nach dem Pod-Austausch |
| API nach Pod-Austausch | Zufälliges Zitat erfolgreich zurückgegeben |
| TLS | quotes und quotesweb: edge, Redirect |

**Lerngewinn:** Deployments stellen den gewünschten Zustand sicher, Services trennen Zugriff von einzelnen Pods, Routen ermöglichen externen HTTPS-Zugriff, ConfigMaps und Secrets trennen Konfiguration von Anwendungscode, und ein PVC erhält Daten über Pod-Austausch hinweg. Der HTTP-500-Fehler zeigt ausserdem, weshalb Anwendungs- und Datenbanktests zusätzlich zum Rollout-Status nötig sind.

Die praktische Ausführung ist anhand der bereitgestellten Screenshots belegt; kein erneuter unabhängiger Cluster-Zugriff. Die Übung wurde nicht für den Produktivbetrieb gehärtet. Bei Nichtgebrauch können die eigenen Workloads nach Absprache auf null skaliert werden; der PVC kann weiterhin Kosten verursachen. Den PVC nicht löschen, wenn die Zitate erhalten bleiben sollen.

Quellen:

- [Red Hat – Learn Kubernetes using Developer Sandbox](https://developers.redhat.com/developer-sandbox/activities/learn-kubernetes-using-red-hat-developer-sandbox-openshift)
- [Quotes Backend](https://github.com/redhat-developer-demos/qotd-python)
- [Quotes Frontend](https://github.com/redhat-developer-demos/quotesweb)
- [Quotes Datenbank und CSV](https://github.com/redhat-developer-demos/quotemysql)

## 27. Persönliche Lernreflexion

### Was habe ich gelernt?

- Cloud-Merkmale, Service- und Deployment-Modelle unterscheiden.
- Angebote von AWS, Azure und Google Cloud vergleichen.
- Quellcode mit Git versionieren, Branches erstellen und mergen.
- FTP/FTPS als Übertragungsweg verstehen.
- Docker mit Rancher Desktop und WSL 2 einsetzen.
- Anwendungen mit Dockerfiles bauen, starten und über GHCR verteilen.
- Images auf bekannte Schwachstellen überprüfen und Alpine einordnen.
- COPY von Bind-Mounts unterscheiden.
- Einen automatisierten Docker-Build in einer CI/CD-Pipeline erklären.
- Horizontale Skalierung und Deployment-Strategien unterscheiden.
- Eine Multi-Container-Anwendung mit Flask und Redis sowie eine statische Website mit Docker Compose konfigurieren.
- Ein Full-Stack-System aus React, Express und MongoDB mit zwei dedizierten Netzwerken und persistentem Datenbank-Volume orchestrieren.
- Die zwölf Faktoren erklären und insbesondere Logs und Admin Processes anhand von Docker erläutern.
- Eine HTML-Anwendung über GHCR auf OpenShift deployen, konfigurieren, skalieren und Rollbacks durchführen.
- Fertige Container-Images in die APPUiO Registry übertragen und über ImageStreams deployen.
- Anfragen auf mehrere PHP-Pods verteilen, Readiness Probes konfigurieren und Self-Healing praktisch überprüfen.
- Eine Quotes-App aus React, Python und MariaDB auf OpenShift deployen, HTTPS-Routen konfigurieren und SQL-Daten importieren.
- Fehler anhand von Logs und SQL-Abfragen eingrenzen sowie Datenpersistenz nach Pod-Austausch nachweisen.

### Herausforderungen

- GitHub-Authentifizierung und fehlende origin-Verbindung.
- FTP-Anmeldung (530).
- Unterscheidung zwischen PowerShell und Container-Shell.
- Port-Konflikte zwischen mehreren Containern.
- Docker Scout als separates CLI-Plugin installieren.
- Fehlende File-Reader-Dateien im ursprünglichen Ordner ergänzen.

### Was möchte ich vertiefen?

CI/CD, automatisierte Deployments, reproduzierbare Builds, Container-Sicherheit, persistente Datenhaltung, fortgeschrittenes Docker Compose und Kubernetes.

**Fazit:** Die Aufgaben zeigen den Zusammenhang zwischen Cloud Computing, Versionsverwaltung und Containerisierung. Besonders wichtig für DevOps sind nachvollziehbare Änderungen, reproduzierbare Images, sichere Abhängigkeiten und eine klare Trennung zwischen Anwendungscode und Laufzeitdaten.

## 28. Nachweise und offene Punkte

| Nachweis | Status |
| --- | --- |
| Git-Übung mit sechs Commits und Merge | Auf GitHub geprüft |
| M210-Quellcode und vier Dockerfiles | Auf GitHub geprüft |
| Hello-World-Container | Erfolgreiche Ausgabe gesehen |
| Docker Scout Installation | Vom Lernenden als erfolgreich gemeldet |
| GHCR-Upload | Vom Lernenden gemeldet; Packages hier nicht separat überprüft |
| Lokale Container und CVE-Ergebnisse | Nicht erneut auf dem eigenen Rechner geprüft |
| FTP-Upload | Erfolg nicht bestätigt |
| CI/CD | Als Denkanstoss dokumentiert, nicht eingerichtet |
| Docker Compose: Flask und Redis | Konfiguration und Quellcode auf GitHub geprüft |
| Docker Compose: HTML-Website | Compose-Datei auf GitHub geprüft |
| Redis-Persistenz, Browser- und Watch-Tests | Erwartete Ergebnisse dokumentiert; lokal nicht erneut geprüft |
| Auftrag 4.3 Full-Stack | Compose-Datei, Quellcode und Git-Push geprüft |
| Full-Stack-Netzwerk- und Persistenztests | Erwartete Ergebnisse dokumentiert; lokal nicht erneut geprüft |
| Auftrag 5.1 | Canva-Präsentation zu Logs und Admin Processes vorbereitet |
| OpenShift CLI und Projekt | Erfolgreicher Login und Projektliste im Screenshot |
| Auftrag 6.3 | Dateien auf GitHub geprüft; alle praktischen Teile laut Rückmeldung abgeschlossen |
| OpenShift Experimente | Drei Pods, Pod-Ersatz und ConfigMap-Anwendung belegt; übrige Detailausgaben nicht vorliegend |
| Auftrag 6.4 Lab 04 und 05 | Registry-Push, Spring Boot, HTTP-/HTTPS-Routen und zwei Say-Hello-Einträge anhand von Screenshots belegt |
| Auftrag 6.4 Lab 06 | Drei bereite PHP-Pods, Lastverteilung, Readiness Probe, Rollout, Self-Healing und abschliessende HTTP-Antwort belegt |
| Auftrag 6.4 unterbruchsfreier Rollout | Nicht eindeutig nachgewiesen; HTTP-Fehler während des Experiments beobachtet |
| Auftrag 6.4 Bonus-Labs 09 und 10 | Freiwillig, nicht als abgeschlossen erfasst |
| Auftrag 7.1 Quotes App | Frontend, V2-API, drei Backend-Pods, ConfigMap, MariaDB und 16 importierte Zitate anhand von Screenshots belegt |
| Auftrag 7.1 Self-Healing und Persistenz | Neuer MariaDB-Pod Running 1/1; COUNT(*) vor und nach Austausch 16; API antwortet |
| Auftrag 7.1 TLS | Beide Routen edge und Redirect; HTTPS-Zugriff belegt, kein separater HTTP-Redirect-Statustest |
| Auftrag 7.1 ConfigMap | Erstellung und Einbindung bestätigt; tatsächliches Auslesen durch V2 nicht separat geprüft |

Für die Abgabe können Screenshots der Container, der GHCR-Packages und der Scout-Ergebnisse ergänzt werden. Keine Passwörter oder Tokens in Screenshots aufnehmen.

## Quellen und Grundlagen

- Kursaufträge des Moduls 210
- [NIST SP 800-145 – The NIST Definition of Cloud Computing](https://csrc.nist.gov/pubs/sp/800/145/final)
- [Docker-Dokumentation](https://docs.docker.com/)
- [Docker Scout CLI](https://github.com/docker/scout-cli)
- [Rancher Desktop](https://docs.rancherdesktop.io/)
- [Git](https://git-scm.com/doc)
- [GitHub-Dokumentation](https://docs.github.com/)
- [Python venv](https://docs.python.org/3/library/venv.html)

- [Docker Compose Getting Started](https://docs.docker.com/compose/gettingstarted/)
- [Docker Compose – Dokumentation](https://docs.docker.com/compose/)
- [Kubernetes – Konzepte](https://kubernetes.io/docs/concepts/)
- [Redis – Dokumentation](https://redis.io/docs/latest/)

- [Originalprojekt docker-compose-sample](https://github.com/modul-i-ch-109/docker-compose-sample)
- [Docker Compose – Networking](https://docs.docker.com/compose/how-tos/networking/)
- [Docker Volumes](https://docs.docker.com/engine/storage/volumes/)

- [The Twelve-Factor App](https://12factor.net/)
- [OpenShift-Dokumentation](https://docs.redhat.com/en/documentation/openshift_container_platform/)

- [APPUiO Tech Labs – Lab 04](https://github.com/appuio/techlab/blob/lab-4/labs/04_deploy_dockerimage.md)
- [APPUiO Tech Labs – Lab 05](https://github.com/appuio/techlab/blob/lab-4/labs/05_create_route.md)
- [APPUiO Tech Labs – Lab 06](https://github.com/appuio/techlab/blob/lab-4/labs/06_scale.md)
- [APPUiO integrierte Container Registry](https://docs.appuio.cloud/user/how-to/use-integrated-registry.html)

- [Red Hat – Learn Kubernetes using Developer Sandbox](https://developers.redhat.com/developer-sandbox/activities/learn-kubernetes-using-red-hat-developer-sandbox-openshift)
- [Quotes Backend](https://github.com/redhat-developer-demos/qotd-python)
- [Quotes Frontend](https://github.com/redhat-developer-demos/quotesweb)
- [Quotes Datenbank und CSV](https://github.com/redhat-developer-demos/quotemysql)
