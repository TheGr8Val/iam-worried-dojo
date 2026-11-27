<div align="center">

<img src="assets/img/banner.svg" alt="IAM Worried — Caso Aurora" width="100%">

# IAM Worried 🔐
### Cuando una sesión legítima se convierte en un problema

*Nadie rompió el login. Robaron lo que viene **después** del login.*

[![DOJO Panama](https://img.shields.io/badge/DOJO-Panama-A968F1?style=for-the-badge)](https://thegr8val.github.io/iam-worried-dojo/)
[![Blue Team](https://img.shields.io/badge/Blue_Team-7F77DD?style=for-the-badge)](#-el-caso-aurora)
[![Sin malware](https://img.shields.io/badge/Sin_malware-EC4899?style=for-the-badge)](#-el-caso-aurora)
[![CC BY 4.0](https://img.shields.io/badge/Licencia-CC_BY_4.0-9999A8?style=for-the-badge)](LICENSE)

**[🌐 Entrar al sitio](https://thegr8val.github.io/iam-worried-dojo/)** ·
**[🎤 Ver slides](https://thegr8val.github.io/iam-worried-dojo/slides/)** ·
**[🧪 Hacer el lab](https://thegr8val.github.io/iam-worried-dojo/lab/)**

</div>

---

## 👋 Hola, soy Val

Doy esta charla en **DOJO Panama** porque me obsesiona una pregunta incómoda:

> **¿Cómo sabe un SOC que una identidad legítima está siendo abusada… antes de que los datos ya hayan salido?**

El MFA se cumplió. El login es válido. El consent lo aceptó un usuario real. Cada log, mirado solo, se ve normal. Este repo es todo lo que armé para mostrar **por qué** y **cómo se detecta**.

Todo gira alrededor del **Caso Aurora**, un incidente ficticio donde no hay malware, solo canales autorizados.

## 🧭 Qué hay aquí

| | | |
|---|---|---|
| 🌐 | [**Sitio interactivo**](https://thegr8val.github.io/iam-worried-dojo/) | Caso Aurora, attack chain, timeline, logs, detecciones, playbook y checklist |
| 🎤 | [**Slides**](https://thegr8val.github.io/iam-worried-dojo/slides/) | 35 slides en el navegador. Flechas del teclado para avanzar |
| 🧪 | [**Laboratorio**](https://thegr8val.github.io/iam-worried-dojo/lab/) | 5 ejercicios guiados sobre logs ficticios |
| 📚 | [**Recursos**](https://thegr8val.github.io/iam-worried-dojo/html/resources.html) | MITRE ATT&CK, Microsoft Learn, cloud y lecturas |

## 🕵️ El Caso Aurora

Seis etapas. Ninguna, sola, es una alerta. **La secuencia por entidad sí lo es.**

```mermaid
flowchart LR
    A["1 · Identidad<br/>AiTM + push aprobado"] --> B["2 · Token<br/>refresh token robado"]
    B --> C["3 · OAuth<br/>consent a DocSync Pro"]
    C --> D["4 · SaaS<br/>lectura masiva"]
    D --> E["5 · Cloud<br/>service principal + listKeys"]
    E --> F["6 · Datos<br/>18,4 GB exfiltrados"]
    style A fill:#14141A,stroke:#7F77DD,color:#fff
    style B fill:#14141A,stroke:#7F77DD,color:#fff
    style C fill:#14141A,stroke:#A968F1,color:#fff
    style D fill:#14141A,stroke:#A968F1,color:#fff
    style E fill:#14141A,stroke:#9999A8,color:#fff
    style F fill:#14141A,stroke:#EC4899,color:#fff
```

<details>
<summary><b>¿Qué te llevas?</b></summary>

- Las **señales** que delatan cada etapa aunque el log "se vea bien".
- **5 detecciones** conceptuales en KQL (MFA fatigue, token replay, consent OAuth, y más).
- Un **playbook** de respuesta y una **checklist** para tu entorno.
- Un **lab** para practicar correlación sin tocar producción.

</details>

<details>
<summary><b>¿Para quién es?</b></summary>

Analistas SOC, threat hunters, detection engineers, equipos de IR e identidad/cloud. Nivel intermedio: ayuda conocer Microsoft 365 / Entra ID y leer KQL básico.

</details>

## 🚀 Cómo usarlo

1. Entra al **[sitio](https://thegr8val.github.io/iam-worried-dojo/)** y sigue la timeline del caso.
2. Haz el **[lab](https://thegr8val.github.io/iam-worried-dojo/lab/)**.
3. Adapta las **[detecciones](https://thegr8val.github.io/iam-worried-dojo/html/detections.html)** a tu entorno. Son **conceptuales**: valida campos y umbrales antes de usarlas.
4. ¿Sin WiFi? Clona el repo y abre `html/index.html`. Es estático, sin CDNs ni trackers.

## 🗂️ Estructura

```
iam-worried-dojo/
├── index.html        → redirige al sitio
├── html/             → inicio, timeline, logs, detecciones, playbook, recursos
├── slides/           → deck en HTML
├── lab/              → 5 ejercicios
├── resources/        → MITRE, Microsoft, cloud, lecturas
└── assets/           → css, js, imágenes
```

## 🛡️ Disclaimer

Nimbus Corp, Valeria R., DocSync Pro, `sp-finreports-etl`, `stfinreports01` y todas las IPs (rangos de documentación RFC 5737) son **ficticios**. Este material es **defensivo**: no hay comandos ofensivos, payloads, URLs de phishing ni pasos para ejecutar ataques. Las opiniones son mías y no representan a ningún empleador.

## 💜 Créditos

- Charla, caso y contenido: **Val Villalobos M.** | [thegr8val.me](https://thegr8val.me) | [@TheGr8Val](https://github.com/TheGr8Val)
- Referencias: MITRE ATT&CK®, Microsoft Learn, Microsoft Threat Intelligence
- MITRE ATT&CK® es marca registrada de The MITRE Corporation

## 📄 Licencia

Texto, sitio y lab bajo [CC BY 4.0](LICENSE). Puedes reutilizarlo citando la fuente.

<div align="center">

<img src="assets/img/qr-repo.png" width="110" alt="QR del repo"><br>
<sub>🖤 hecho con curiosidad y demasiados logs</sub>

</div>
