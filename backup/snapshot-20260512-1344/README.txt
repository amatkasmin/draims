BACKUP SNAPSHOT — volledige kopie na provincies + typografie + logo-wijzigingen

Inhoud: app/, components/, lib/, agents/ op moment van snapshot.

Terugzetten (PowerShell, eerst huidige werkmap veiligstellen):
  robocopy .\backup\snapshot-YYYYMMDD-HHMM\app .\app /MIR
  robocopy .\backup\snapshot-YYYYMMDD-HHMM\components .\components /MIR
  robocopy .\backup\snapshot-YYYYMMDD-HHMM\lib .\lib /MIR
  robocopy .\backup\snapshot-YYYYMMDD-HHMM\agents .\agents /MIR

Vervang snapshot-YYYYMMDD-HHMM door deze mapnaam. /MIR overschrijft doel.
