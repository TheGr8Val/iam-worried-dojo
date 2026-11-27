# Ejercicio 3 — OAuth abuse

> Caso Aurora · Detección relacionada: **D3** · Datos ficticios

## Objetivo
Separar un consentimiento OAuth riesgoso de los consentimientos legítimos de todos los días.

## Logs
AuditLogs (Consent to application) + contexto de riesgo de SigninLogs.

```text
Time   InitiatedBy  App            Publisher        Scopes                                   AppFirstSeen  RiskPrevSignIn
08:15  ana.p        Zoom           verificado       User.Read Calendars.ReadWrite             2023-04-02    none
09:20  luis.c       Miro           verificado       User.Read Files.Read                      2024-01-11    none
10:18  john.c    DocSync Pro    no verificado    Mail.Read Files.Read.All offline_access   hoy           high
13:40  marta.g      Grammarly      verificado       User.Read offline_access                  2022-09-30    none
```

## Señales
- Scopes de lectura amplia + offline_access
- App vista por primera vez en el tenant
- Publisher no verificado
- Sign-in riesgoso previo del mismo usuario

## Tarea
Prioriza los cuatro consentimientos. Define qué combinación de señales eleva uno a alerta alta y escribe la respuesta en tres pasos.

## Analogía (opcional)
Dar consent es prestarle tu llave a una app para que la use a tu nombre. El reset de contraseña no recupera esa llave.

## Pregunta de reflexión
Si tu tenant permite que cualquier usuario dé consent a cualquier app, ¿qué control preventivo propondrías y quién debería aprobarlo?

## Criterio de éxito
Explicas por qué offline_access aumenta el riesgo y por qué el reset de contraseña no basta.

<details>
<summary>Resultado esperado (ábrelo al terminar)</summary>

Solo DocSync Pro cumple todas las señales → D3 alta. Respuesta: revocar el grant, deshabilitar el service principal de la app, revisar su actividad (MailItemsAccessed/FileDownloaded).

</details>

---
[← Volver al lab](index.html) · [Detecciones](../html/detections.html)
