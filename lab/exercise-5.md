# Ejercicio 5 — Exfiltración

> Caso Aurora · Detección relacionada: **D5** · Datos ficticios

## Objetivo
Detectar lectura masiva de datos con baseline por cuenta, no con un umbral global.

## Logs
StorageBlobLogs (dos storage accounts).

```text
Account          Ventana 15 min  Caller             AuthType     GB     p99 (30 días)
stbackups01      02:00           10.20.0.40         OAuth        42.0   55.0
stbackups01      02:15           10.20.0.40         OAuth        38.5   55.0
stfinreports01   12:20           198.51.100.23      AccountKey    5.1    0.8
stfinreports01   12:35           198.51.100.23      AccountKey    6.9    0.8
stfinreports01   12:50           198.51.100.23      AccountKey    6.4    0.8
stfinreports01   09:00           10.20.0.15         OAuth         0.3    0.8
```

## Señales
- GB por ventana sobre el p99 de esa cuenta
- Autenticación AccountKey en lugar de Entra ID
- IP externa ya vista en etapas previas

## Tarea
Decide qué filas alertan con un umbral global de 10 GB y cuáles con baseline p99 por cuenta. Calcula el total exfiltrado y redacta las tres primeras acciones de respuesta.

## Analogía (opcional)
Sacar cajas de la bodega. En la bodega de backups salen 40 cajas cada noche; en la de finanzas, cinco ya es raro.

## Pregunta de reflexión
Si llegas a esta alerta, ¿en qué etapa anterior debió haberse detectado el caso? ¿Qué te faltaba para lograrlo?

## Criterio de éxito
Demuestras por qué el umbral global falla, sumas correctamente el volumen y priorizas preservar evidencia.

<details>
<summary>Resultado esperado (ábrelo al terminar)</summary>

Umbral global: alerta en stbackups01 (falso positivo) y se pierde stfinreports01. Baseline p99: alerta en las tres ventanas de stfinreports01 (≈18,4 GB). Respuesta: rotar keys, invalidar SAS, preservar logs.

</details>

---
[← Volver al lab](index.html) · [Detecciones](../html/detections.html)
