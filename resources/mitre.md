# MITRE ATT&CK

Técnicas y detection strategies usadas en el Caso Aurora.

- [T1528 — Steal Application Access Token](https://attack.mitre.org/techniques/T1528/)
- [T1550 — Use Alternate Authentication Material](https://attack.mitre.org/techniques/T1550/)
- [T1550.001 — Application Access Token](https://attack.mitre.org/techniques/T1550/001/)
- [T1539 — Steal Web Session Cookie](https://attack.mitre.org/techniques/T1539/)
- [T1621 — MFA Request Generation](https://attack.mitre.org/techniques/T1621/)
- [T1078.004 — Cloud Accounts](https://attack.mitre.org/techniques/T1078/004/)
- [T1530 — Data from Cloud Storage](https://attack.mitre.org/techniques/T1530/)
- [DET0515 — Detection Strategy for T1528](https://attack.mitre.org/detectionstrategies/DET0515/)
- [DET0185 — Application Access Token (T1550.001)](https://attack.mitre.org/detectionstrategies/DET0185/)
- [DET0338 — Use Alternate Authentication Material (T1550)](https://attack.mitre.org/detectionstrategies/DET0338/)
- [DET0008 — Remote Cloud Logins via Valid Accounts](https://attack.mitre.org/detectionstrategies/DET0008/)
- [DET0402 — Cloud Service Discovery](https://attack.mitre.org/detectionstrategies/DET0402/)
- [DET0546 — Abused or Compromised Cloud Accounts](https://attack.mitre.org/detectionstrategies/DET0546/)
- [DET0578 — Cloud Storage Object Discovery](https://attack.mitre.org/detectionstrategies/DET0578/)

## Mapa etapa → técnica → DET

| Etapa | Técnicas | Detection strategy | Detección |
|---|---|---|---|
| Identidad | T1566.002, T1621, T1557 | DET0008 | D1 |
| Token | T1539, T1550.001 | DET0185, DET0338 | D2 |
| OAuth | T1528 | DET0515 | D3 |
| Cloud | T1078.004, T1098.001, T1526 | DET0546, DET0402 | D4 |
| Datos | T1530, T1537, T1567 | DET0578 | D5 |
