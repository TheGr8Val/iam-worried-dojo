# Ejercicio 1 — Identidad comprometida

> Caso Aurora · Detección relacionada: **D1** · Datos ficticios

## Objetivo
Distinguir una fatiga de MFA con aprobación anómala de un usuario que simplemente perdió su teléfono.

## Logs
SigninLogs (muestra ficticia abajo).

```text
TimeGenerated        UserPrincipalName          ResultType  IPAddress       ASN     DeviceManaged
09:35:02  john.c@nimbus.example  500121      203.0.113.45    AS64500  false
09:35:51  john.c@nimbus.example  500121      203.0.113.45    AS64500  false
09:36:40  john.c@nimbus.example  500121      203.0.113.45    AS64500  false
09:37:58  john.c@nimbus.example  500121      203.0.113.45    AS64500  false
09:39:10  john.c@nimbus.example  500121      203.0.113.45    AS64500  false
09:40:22  john.c@nimbus.example  500121      203.0.113.45    AS64500  false
09:41:05  john.c@nimbus.example  0           203.0.113.45    AS64500  false
--- contexto: últimos 30 días de john.c → solo AS64496 (oficina) y AS64499 (ISP hogar), dispositivo gestionado
11:02:13  diego.m@nimbus.example    500121      192.0.2.10      AS64496  true
11:03:40  diego.m@nimbus.example    500121      192.0.2.10      AS64496  true
11:09:55  diego.m@nimbus.example    0           192.0.2.10      AS64496  true
```

## Señales
- Número de desafíos MFA en una ventana corta
- Desafíos denegados seguidos de una aprobación
- ASN y estado del dispositivo frente al historial del usuario

## Tarea
Compara a john.c y diego.m. Decide cuál es una alerta y con qué severidad. Escribe la lógica de la detección en pseudocódigo o KQL conceptual y define una exclusión razonable.

## Analogía (opcional)
Alguien toca tu timbre siete veces hasta que abres. Lo importante no es el timbre, sino quién estaba en la puerta.

## Pregunta de reflexión
¿Qué cambia en tu detección si la organización usa number matching? ¿Qué señal sigue siendo útil contra un proxy AiTM?

## Criterio de éxito
Identificas a john.c como verdadero positivo, justificas la severidad con ASN + dispositivo y propones al menos un falso positivo concreto.

<details>
<summary>Resultado esperado (ábrelo al terminar)</summary>

john.c: 6 fallos + 1 éxito desde un ASN y dispositivo sin historial → D1, severidad alta. diego.m: dos fallos y un éxito desde la oficina con dispositivo gestionado → no alerta (probable cambio de teléfono o distracción).

</details>

---
[← Volver al lab](index.html) · [Detecciones](../html/detections.html)
