# Ejercicio 2 — Token replay

> Caso Aurora · Detección relacionada: **D2** · Datos ficticios

## Objetivo
Detectar la reutilización de un token desde una IP donde el usuario nunca inició sesión interactivamente.

## Logs
SigninLogs + AADNonInteractiveUserSignInLogs.

```text
[SigninLogs · interactivos, últimas 24 h]
09:41:05  john.c  IP 203.0.113.45   SessionId 8f2c…a91
08:02:11  john.c  IP 192.0.2.44     SessionId 77b1…c03   (oficina)

[AADNonInteractiveUserSignInLogs · última hora]
09:58:40  john.c  IP 192.0.2.44     SessionId 77b1…c03   App Teams
10:05:12  john.c  IP 198.51.100.23  SessionId 8f2c…a91   App Exchange Online  UA: nunca visto
10:07:30  john.c  IP 198.51.100.23  SessionId 8f2c…a91   App Microsoft Graph
10:11:02  john.c  IP 198.51.100.23  SessionId 8f2c…a91   App SharePoint Online
```

## Señales
- IP en sign-ins no interactivos sin login interactivo previo
- Misma SessionId desde más de una IP
- User agent nunca visto

## Tarea
Encuentra los sign-ins no interactivos que no tienen login interactivo detrás. Agrupa por SessionId y explica por qué la SessionId 8f2c…a91 es más importante que la IP.

## Analogía (opcional)
Alguien usando tu pase después de que entraste. El torniquete ve un pase válido; la cámara ve otra cara.

## Pregunta de reflexión
¿Qué falsos positivos generaría tu VPN corporativa o un proxy SSE? ¿Cómo los excluirías sin cegar la detección?

## Criterio de éxito
Tu lógica usa un leftanti (o equivalente) entre tablas, agrupa por SessionId y propone revocar sesiones como primera respuesta.

<details>
<summary>Resultado esperado (ábrelo al terminar)</summary>

Las tres filas desde 198.51.100.23 con SessionId 8f2c…a91. La sesión nació en 203.0.113.45 y salta a otra IP sin login: replay. 77b1…c03 es normal (misma IP de oficina).

</details>

---
[← Volver al lab](index.html) · [Detecciones](../html/detections.html)
