BACKUP SNAPSHOT — layout / typography baseline voor rollback

Inhoud: kopieen van app/, components/, lib/, agents/ op het moment van deze snapshot.

Terugzetten (PowerShell, na eerst huidige staat elders te bewaren):
  robocopy .\backup\snapshot-YYYYMMDD-HHMM\app .\app /MIR
  robocopy .\backup\snapshot-YYYYMMDD-HHMM\components .\components /MIR
  robocopy .\backup\snapshot-YYYYMMDD-HHMM\lib .\lib /MIR
  robocopy .\backup\snapshot-YYYYMMDD-HHMM\agents .\agents /MIR

/MIR overschrijft bestanden in doel. Pas het snapshot-pad aan naar deze mapnaam.
