# Ejercicio 4 — Escalada IAM

> Caso Aurora · Detección relacionada: **D4** · Datos ficticios

## Objetivo
Detectar el abuso de una identidad de máquina y conectarlo con la identidad humana comprometida.

## Logs
AADServicePrincipalSignInLogs + AzureActivity.

```text
[AADServicePrincipalSignInLogs]
02:00  sp-finreports-etl   IP 10.20.0.15 (runner interno)   clientSecret  ← todos los días
12:02  sp-finreports-etl   IP 198.51.100.23                 clientSecret

[AzureActivity · últimos 30 días para sp-finreports-etl]
Microsoft.DataFactory/factories/pipelines/createRun/action      diario

[AzureActivity · hoy]
12:15  sp-finreports-etl  Microsoft.Storage/storageAccounts/listKeys/action  stfinreports01
```

## Señales
- Primera vez que el SP ejecuta una operación sensible
- IP del SP fuera de su patrón
- IP coincide con la sesión riesgosa de un usuario

## Tarea
Explica qué hace sospechoso este evento y qué evidencia une a sp-finreports-etl con john.c. Indica qué NO vas a encontrar en AzureActivity y por qué.

## Analogía (opcional)
Un empleado interno con llaves propias que todas las noches abre la misma puerta, y hoy pidió el manojo de llaves maestras desde la calle.

## Pregunta de reflexión
¿Qué cambiaría si sp-finreports-etl fuera una managed identity en lugar de un SP con secret?

## Criterio de éxito
Conectas humano y máquina por un pivote concreto y propones rotar secret y keys coordinando con el dueño del pipeline.

<details>
<summary>Resultado esperado (ábrelo al terminar)</summary>

listKeys por primera vez + sign-in desde 198.51.100.23, la misma IP del token replay de john.c → D4 crítica. AzureActivity no registra lecturas: la enumeración se infiere de los sign-ins del SP.

</details>

---
[← Volver al lab](index.html) · [Detecciones](../html/detections.html)
