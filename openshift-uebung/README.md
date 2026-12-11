# Auftrag 6.3 – HTML-Seite auf OpenShift

Die HTML-Seite aus docker-uebung wurde unverändert übernommen. Das Image basiert auf nginxinc/nginx-unprivileged:latest und lauscht auf Port 8080. Die OpenShift-Manifeste sind in openshift/ getrennt von compose.yml, damit oc apply -f ./openshift nicht versehentlich die Compose-Datei verarbeitet.

## Teil 1 – Build, lokaler Test und Deployment

PowerShell im Ordner openshift-uebung. Rancher Desktop muss laufen. Port 8080 muss frei sein. Vor dem Push mit einem Classic PAT mit write:packages anmelden; das OpenShift-Pull-Secret benötigt nur read:packages. Keine Tokens committen.

~~~powershell
docker build -t ghcr.io/sp1kedcherryx0/html-openshift-app:v1 .
docker run -d --name html-oc-test -p 8080:8080 ghcr.io/sp1kedcherryx0/html-openshift-app:v1
Start-Process "http://localhost:8080"
docker rm -f html-oc-test
docker login ghcr.io -u Sp1kedCherryX0
docker push ghcr.io/sp1kedcherryx0/html-openshift-app:v1
oc project 264831-smekonor1
oc get secret ghcr
oc apply -f ./openshift/deployment.yml
oc apply -f ./openshift/service.yml
oc apply -f ./openshift/route.yml
oc rollout status deployment/web-app --timeout=120s
oc get pods
oc get routes
$routeHost = oc get route web-app-route -o jsonpath='{.spec.host}'
Start-Process "https://$routeHost/"
~~~

## Teil 2 – Docker Compose

~~~powershell
docker compose up -d --build
docker compose ps
Start-Process "http://localhost:8080/"
Start-Process "http://localhost:8080/umgebung.html"
docker compose logs -f
# Ctrl+C beendet die Log-Anzeige.
docker compose up -d --scale web=3
# Tatsächliche Fehlermeldung notieren: fester Host-Port 8080 ist nur einmal belegbar.
docker compose up -d --scale web=1
~~~

## Teil 3 – ConfigMap und Probes

~~~powershell
Copy-Item ./varianten/configmap.yml ./openshift/configmap.yml
Copy-Item ./varianten/deployment-extended.yml ./openshift/deployment.yml -Force
oc apply -f ./openshift
oc rollout status deployment/web-app --timeout=120s
Start-Process "https://$routeHost/umgebung.html"
notepad ./openshift/configmap.yml
# Text ändern und speichern.
oc apply -f ./openshift/configmap.yml
# Seite neu laden, Beobachtung notieren.
oc rollout restart deployment/web-app
oc rollout status deployment/web-app --timeout=120s
Start-Process "https://$routeHost/umgebung.html"
~~~

Erwartung: Wegen subPath wird die Datei im bestehenden Pod nicht automatisch aktualisiert; nach dem Rollout ist der geänderte Inhalt sichtbar. Das Image bleibt gleich.

## Teil 4 – Experimente

Vor jedem Experiment die eigene Vorhersage aufschreiben. In einem zweiten Terminal: oc get pods -w.

~~~powershell
# A – Skalieren
oc scale deployment/web-app --replicas=3
oc rollout status deployment/web-app --timeout=120s
oc get pods -o wide
1..9 | ForEach-Object { curl.exe -s -o NUL "https://$routeHost/" }
oc logs -l app=web-app --prefix --tail=5

# B – Pod löschen
$pod = oc get pods -l app=web-app -o jsonpath='{.items[0].metadata.name}'
oc exec $pod -- sh -c "echo hallo > /tmp/notiz.txt && cat /tmp/notiz.txt"
oc delete pod $pod
oc rollout status deployment/web-app --timeout=120s
oc get pods
# Den neu entstandenen Pod auswählen (Name aus oc get pods):
$newPod = Read-Host "Name des neuen Pods"
oc exec $newPod -- cat /tmp/notiz.txt

# C – Logs
oc logs -f deployment/web-app
# Ctrl+C
docker compose logs -f
# Ctrl+C

# D – Fehlerhaftes Release
oc set image deployment/web-app web-app=ghcr.io/sp1kedcherryx0/html-openshift-app:v99
oc get pods
oc rollout status deployment/web-app --timeout=30s
# Website testen, Status und Logs dokumentieren.
oc rollout history deployment/web-app
oc rollout undo deployment/web-app
oc rollout status deployment/web-app --timeout=120s

# E – Desired State
oc get deployment web-app
oc apply -f ./openshift
oc get deployment web-app
~~~

| Experiment | Erwartung (Vorhersage) | Tatsächliche Beobachtung | Faktor |
| --- | --- | --- | --- |
| A | Drei Pods, Service verteilt Anfragen; Compose kollidiert am Host-Port | Drei Pods mit READY 1/1, Running und 0 Restarts im Screenshot bestätigt; genaue Compose-Fehlermeldung und Verteilung der neun Requests nicht vorliegend | VIII |
| B | Ersatz-Pod entsteht; /tmp/notiz.txt fehlt | Datei mit Inhalt hallo erstellt, ursprünglicher Pod gelöscht, neuer Pod mit AGE 3s und READY 1/1 sichtbar. Abschliessender Test laut Rückmeldung durchgeführt; konkrete cat-Ausgabe nicht vorliegend. | VI, IX |
| C | Nginx-Logs über stdout/stderr sichtbar | Experiment laut Rückmeldung abgeschlossen; konkrete Log-Ausgaben nicht vorliegend. | XI |
| D | Fehler beim Image-Pull; gesunde alte Pods können weiter bedienen; Rollback stellt v1 wieder her | Experiment laut Rückmeldung abgeschlossen; genauer Pod-Status, Erreichbarkeit während des fehlerhaften Releases und Rollback-Ausgabe nicht vorliegend. | V, IX |
| E | YAML setzt Replicas wieder auf 1 | Experiment laut Rückmeldung abgeschlossen; abschliessende Replica-Anzahl nicht separat belegt. | VIII |

## Vergleich

| Compose | OpenShift | Unterschied |
| --- | --- | --- |
| services.web | Deployment + Service | Workload und Netzwerk getrennt |
| build: . | Externer Build / BuildConfig | Deployment zieht ein fertiges Image |
| image | containers[].image | Image-Referenz |
| ports | Service + Route | Interne Port-Zuordnung plus HTTPS-Zugang |
| volumes (Konfiguration) | ConfigMap + volumeMounts | Konfiguration wird im Cluster verwaltet |
| restart: always | restartPolicy: Always + Deployment | Container-Neustart und Ersatz-Pods |
| --scale web=3 | spec.replicas / oc scale | Mehrere Pods teilen einen Service |
| depends_on | Kein direkter Ersatz; readinessProbe, Wiederholungslogik | Verfügbarkeit statt fester Startreihenfolge |
| Kein direktes Gegenstück | Route mit TLS | Externe HTTPS-Route |

## 12-Factor-Matrix

| Faktor | Docker Compose | OpenShift | Im Auftrag |
| --- | --- | --- | --- |
| I Codebase | Git-Repository | Gleiches Git-Repository | M210 |
| II Dependencies | Dockerfile | Fertiges Container-Image | nginx-unprivileged |
| III Config | Bind-Mount | ConfigMap | umgebung.html |
| IV Backing Services | Separate Services | Service/Secret für externe Ressourcen | Keine Datenbank in dieser statischen App; GHCR ist Registry, nicht Laufzeit-Backing-Service |
| V Build, Release, Run | Build/Tag/Start | Image-Pull und Deployment/Rollback | v1 und v99 |
| VI Processes | Stateless Nginx | Austauschbare Pods | Experiment B |
| VII Port Binding | 8080:8080 | Service + Route | Port 8080 |
| VIII Concurrency | Scale, hier fester Port als Hindernis | Replicas | Experiment A |
| IX Disposability | Container neu erstellen | Probes und Ersatz-Pods | B, D |
| X Dev/Prod Parity | Gleiches Image | Gleiches Image | Teil 1–3 |
| XI Logs | docker compose logs | oc logs | Experiment C |
| XII Admin Processes | docker compose run --rm | Kubernetes Job | Konzept; kein Admin-Skript in dieser App |

CI/CD automatisiert Build, Push und Deployment, reduziert manuelle Fehler und unterstützt insbesondere Faktor V. Bei einem neuen Tag v2 muss die Image-Referenz im Deployment aktualisiert werden (oc set image oder YAML ändern und apply); ein rollout restart alleine zieht weiterhin den konfigurierten Tag.

## Ergebnis und Fehlerbehebung (11.12.2026)

- Docker-Build mit nginx-unprivileged erfolgreich (Terminalausgabe 7/7 FINISHED), Testcontainer gestartet und danach entfernt.
- Der anfängliche Build-Fehler entstand durch den fehlenden Build-Kontext (Punkt am Ende des Befehls). Ein zweiter Löschversuch meldete erwartungsgemäss No such container.
- GHCR-Login nach erneuter Authentifizierung erfolgreich. Beim ersten Push wurden Layer übertragen, aber die Registry lehnte den Abschluss ab. Als Lösungsversuch wurde docker push --platform linux/amd64 empfohlen. Anschliessend meldete der Lernende eine JSON-Ausgabe von docker manifest inspect und den erfolgreichen Zugriff auf die OpenShift-Webseite. Die genaue Ursache der ursprünglichen Push-Ablehnung ist nicht bewiesen.
- OpenShift-Deployment und HTTPS-Zugriff laut Rückmeldung erfolgreich. Docker Compose einschliesslich Skalierungsversuch laut Rückmeldung erledigt.
- ConfigMap: Eine versehentliche Änderung der apiVersion auf v2 führte zu einem Mapping-Fehler. Korrekt ist v1; nur der HTML-Inhalt unter data wird geändert. Nach der Korrektur bestätigte das Terminal configmap/web-app-config configured. Die Warnung zum CPU/RAM-Fair-Use-Verhältnis war kein Abbruch. ConfigMap-Experiment inklusive Rollout laut Rückmeldung abgeschlossen.
- Drei Pods und automatischer Pod-Ersatz sind durch Terminal-Screenshots belegt. Beim ersten Test des neuen Pods war die Variable newPod leer; der direkte Aufruf mit dem Namen des Ersatz-Pods wurde als Korrektur verwendet.
- Experimente A–E wurden laut abschliessender Rückmeldung vollständig durchgeführt. Nicht vorliegende Detailausgaben wurden nicht als Messwerte erfunden.

**Status:** Praktischer Auftrag laut Rückmeldung abgeschlossen. Die Konfigurationen und Dokumentation sind versioniert; lokale Änderungen an deployment.yml und configmap.yml müssen bei Bedarf noch gezielt gepusht werden. Keine Zugangsdaten committen. Die genauen Ausgaben der nicht einzeln belegten Tests können als Screenshots ergänzt werden.

Quellen: Kursauftrag 6.3, https://12factor.net/, https://kubernetes.io/docs/concepts/configuration/configmap/, https://github.com/nginx/docker-nginx-unprivileged.
