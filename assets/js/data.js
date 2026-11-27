window.AURORA = {
 "chain": [
  {
   "id": "identidad",
   "name": "Identidad",
   "type": "identidad",
   "what": "Phishing con proxy adversary-in-the-middle y fatiga de MFA. John aprueba el séptimo push.",
   "analogy": "MFA fatigue = alguien tocando tu timbre hasta que abres.",
   "limit": "En AiTM el proxy usa tu contraseña real en tiempo real; no basta con ‘no abrir’, hay que ver desde dónde se tocó.",
   "attack": [
    "T1566.002",
    "T1621",
    "T1557"
   ],
   "logs": [
    "SigninLogs"
   ],
   "det": "D1"
  },
  {
   "id": "token",
   "name": "Token",
   "type": "identidad",
   "what": "El atacante reutiliza la cookie de sesión y el refresh token desde otra IP, sin volver a pasar por MFA.",
   "analogy": "Refresh token = llave maestra que fabrica llaves temporales.",
   "limit": "La llave maestra se puede revocar centralmente (revocar sesiones); una llave física copiada no.",
   "attack": [
    "T1539",
    "T1550.001"
   ],
   "logs": [
    "AADNonInteractiveUserSignInLogs"
   ],
   "det": "D2"
  },
  {
   "id": "oauth",
   "name": "OAuth",
   "type": "identidad",
   "what": "Se concede consentimiento a la app multitenant ‘DocSync Pro’ con Mail.Read, Files.Read.All y offline_access.",
   "analogy": "OAuth consent = permiso para que una app use tu llave.",
   "limit": "Ese permiso vive como objeto en el tenant (service principal + grant): se audita y se revoca, y sobrevive al reset de contraseña.",
   "attack": [
    "T1528"
   ],
   "logs": [
    "AuditLogs"
   ],
   "det": "D3"
  },
  {
   "id": "saas",
   "name": "SaaS",
   "type": "saas",
   "what": "La app lee unos 2.300 correos y descarga 640 archivos de SharePoint de finanzas. Encuentra el secret de un service principal.",
   "analogy": "Exfiltración = sacar cajas de la bodega.",
   "limit": "Cada caja deja registro (MailItemsAccessed, FileDownloaded) solo si la auditoría correcta está encendida.",
   "attack": [
    "T1114.002",
    "T1213.002",
    "T1552.001"
   ],
   "logs": [
    "OfficeActivity"
   ],
   "det": "D5"
  },
  {
   "id": "cloud",
   "name": "Cloud",
   "type": "cloud",
   "what": "Con el secret, se autentica como sp-finreports-etl desde la misma IP y ejecuta listKeys sobre stfinreports01.",
   "analogy": "Service principal = empleado interno con llaves propias.",
   "limit": "Un SP con secret se usa desde cualquier lugar si alguien copia el secret; una managed identity no tiene secret que copiar.",
   "attack": [
    "T1078.004",
    "T1098.001",
    "T1526"
   ],
   "logs": [
    "AADServicePrincipalSignInLogs",
    "AzureActivity"
   ],
   "det": "D4"
  },
  {
   "id": "datos",
   "name": "Datos",
   "type": "cloud",
   "what": "Lectura masiva de blobs con AccountKey: 18,4 GB en 35 minutos desde una IP externa.",
   "analogy": "Blast radius = cuántas habitaciones abre una llave robada.",
   "limit": "En cloud las ‘habitaciones’ incluyen otras identidades a las que se puede saltar.",
   "attack": [
    "T1530",
    "T1537",
    "T1567"
   ],
   "logs": [
    "StorageBlobLogs"
   ],
   "det": "D5"
  }
 ],
 "events": [
  {
   "t": "09:12",
   "stage": "identidad",
   "type": "identidad",
   "title": "Correo con enlace de ‘documento compartido’",
   "desc": "John abre un correo que simula un documento compartido. El enlace lleva a una página de login idéntica a la de Microsoft (proxy AiTM). No reproducimos la URL.",
   "log": "OfficeActivity / EmailEvents",
   "ev": [
    [
     "RecipientEmailAddress",
     "john.c@nimbus.example"
    ],
    [
     "Subject",
     "Reporte Q3 – revisión pendiente"
    ],
    [
     "UrlCount",
     "1"
    ],
    [
     "DeliveryAction",
     "Delivered",
     1
    ]
   ],
   "alert": ""
  },
  {
   "t": "09:35",
   "stage": "identidad",
   "type": "identidad",
   "title": "Ráfaga de 7 pushes MFA",
   "desc": "Seis desafíos denegados o sin respuesta. Al séptimo, John aprueba.",
   "log": "SigninLogs",
   "ev": [
    [
     "UserPrincipalName",
     "john.c@nimbus.example"
    ],
    [
     "ResultType",
     "500121 ×6 → 0",
     1
    ],
    [
     "AuthenticationRequirement",
     "multiFactorAuthentication"
    ],
    [
     "IPAddress",
     "203.0.113.45"
    ]
   ],
   "alert": ""
  },
  {
   "t": "09:41",
   "stage": "identidad",
   "type": "identidad",
   "title": "Login exitoso desde ASN nuevo",
   "desc": "El login aprobado viene de un ASN nunca visto para el usuario y de un dispositivo no registrado.",
   "log": "SigninLogs",
   "ev": [
    [
     "IPAddress",
     "203.0.113.45"
    ],
    [
     "AutonomousSystemNumber",
     "nunca visto (30 días)",
     1
    ],
    [
     "DeviceDetail.isManaged",
     "false",
     1
    ],
    [
     "SessionId",
     "8f2c…a91"
    ]
   ],
   "alert": "D1 · Media"
  },
  {
   "t": "10:05",
   "stage": "token",
   "type": "identidad",
   "title": "Misma SessionId en una segunda IP",
   "desc": "Sign-ins no interactivos con la misma SessionId desde 198.51.100.23, IP sin ningún login interactivo previo.",
   "log": "AADNonInteractiveUserSignInLogs",
   "ev": [
    [
     "SessionId",
     "8f2c…a91 (la misma)"
    ],
    [
     "IPAddress",
     "198.51.100.23",
     1
    ],
    [
     "IsInteractive",
     "false"
    ],
    [
     "UserAgent",
     "cliente nunca visto",
     1
    ]
   ],
   "alert": "D2 · Alta"
  },
  {
   "t": "10:18",
   "stage": "oauth",
   "type": "identidad",
   "title": "Consentimiento a ‘DocSync Pro’",
   "desc": "Consent de usuario a una app nueva en el tenant, publisher no verificado, con scopes amplios y offline_access.",
   "log": "AuditLogs",
   "ev": [
    [
     "OperationName",
     "Consent to application"
    ],
    [
     "InitiatedBy",
     "john.c@nimbus.example"
    ],
    [
     "Permissions",
     "Mail.Read Files.Read.All offline_access",
     1
    ],
    [
     "IsAdminConsent",
     "False"
    ]
   ],
   "alert": "D3 · Alta"
  },
  {
   "t": "10:20",
   "stage": "oauth",
   "type": "identidad",
   "title": "Correlación: se abre el caso AURORA-001",
   "desc": "Tres detecciones sobre la misma entidad (John) en 40 minutos se agrupan en un incidente. Aquí el SOC tiene dos horas de ventaja.",
   "log": "SIEM / incidentes",
   "ev": [
    [
     "Entidad",
     "john.c@nimbus.example"
    ],
    [
     "Alertas",
     "D1 + D2 + D3",
     1
    ],
    [
     "Severidad",
     "Crítica",
     1
    ]
   ],
   "alert": "CASO"
  },
  {
   "t": "10:20–11:30",
   "stage": "saas",
   "type": "saas",
   "title": "Lectura masiva de correo y SharePoint",
   "desc": "La app DocSync Pro accede a unos 2.300 correos y se descargan 640 archivos de la biblioteca de finanzas.",
   "log": "OfficeActivity",
   "ev": [
    [
     "Operation",
     "MailItemsAccessed ×2.300",
     1
    ],
    [
     "AppId",
     "DocSync Pro"
    ],
    [
     "Operation",
     "FileDownloaded ×640",
     1
    ],
    [
     "Site",
     "/sites/finanzas"
    ]
   ],
   "alert": ""
  },
  {
   "t": "11:40",
   "stage": "saas",
   "type": "saas",
   "title": "Aparece el client secret de un service principal en SharePoint",
   "desc": "Entre los archivos leídos hay un documento de un proyecto de ETL con el client secret de sp-finreports-etl. Todavía no es una key del storage: es una identidad.",
   "log": "OfficeActivity",
   "ev": [
    [
     "Operation",
     "FileDownloaded"
    ],
    [
     "ObjectId",
     "/sites/finanzas/ETL/setup-pipeline.docx",
     1
    ],
    [
     "ClientIP",
     "198.51.100.23",
     1
    ]
   ],
   "alert": ""
  },
  {
   "t": "12:02",
   "stage": "cloud",
   "type": "cloud",
   "title": "Service principal entra con el client secret robado",
   "desc": "sp-finreports-etl se autentica con client secret desde 198.51.100.23. Nunca antes desde esa IP.",
   "log": "AADServicePrincipalSignInLogs",
   "ev": [
    [
     "ServicePrincipalName",
     "sp-finreports-etl"
    ],
    [
     "IPAddress",
     "198.51.100.23",
     1
    ],
    [
     "ClientCredentialType",
     "clientSecret"
    ],
    [
     "Historial",
     "primera vez para esta IP",
     1
    ]
   ],
   "alert": "D4 · Crítica"
  },
  {
   "t": "12:15",
   "stage": "cloud",
   "type": "cloud",
   "title": "El SP obtiene las account keys de stfinreports01 (listKeys)",
   "desc": "El SP obtiene las access keys del storage account. Primera vez que ejecuta esta operación.",
   "log": "AzureActivity",
   "ev": [
    [
     "OperationNameValue",
     "Microsoft.Storage/storageAccounts/listKeys/action",
     1
    ],
    [
     "Caller",
     "sp-finreports-etl"
    ],
    [
     "Resource",
     "stfinreports01"
    ]
   ],
   "alert": "D4 · Crítica"
  },
  {
   "t": "12:20–12:55",
   "stage": "datos",
   "type": "cloud",
   "title": "18,4 GB leídos con la account key, sin Entra ID",
   "desc": "Lectura masiva de blobs autenticada con la account key obtenida en listKeys, desde la misma IP externa. Ya no hay identidad de Entra en el log: solo AccountKey y una IP.",
   "log": "StorageBlobLogs",
   "ev": [
    [
     "OperationName",
     "GetBlob"
    ],
    [
     "AuthenticationType",
     "AccountKey",
     1
    ],
    [
     "CallerIpAddress",
     "198.51.100.23",
     1
    ],
    [
     "Σ ResponseBodySize",
     "18,4 GB en 35 min",
     1
    ]
   ],
   "alert": "D5 · Crítica"
  }
 ],
 "dets": [
  {
   "id": "D1",
   "name": "MFA fatigue con aprobación anómala",
   "sev": "Media → Alta",
   "sevc": "alert",
   "tech": "T1621 MFA Request Generation",
   "det": "DET0008",
   "asset": "Cuenta de usuario",
   "src": "SigninLogs",
   "fields": "ResultType, AuthenticationRequirement, AuthenticationDetails, IPAddress, AutonomousSystemNumber",
   "signal": "≥5 desafíos MFA en 10 min con ≥1 aprobado.",
   "corr": "Aprobación desde IP/ASN sin historial de 30 días para el usuario; dispositivo no registrado.",
   "fp": "Cambio de teléfono, reinstalación de Authenticator, viajes, apps que reintentan.",
   "resp": "Validar con la persona fuera de banda; revocar sesiones; revisar métodos MFA registrados recientemente.",
   "analogy": "Alguien tocando tu timbre hasta que abres.",
   "q": "SigninLogs\n| where TimeGenerated > ago(1h)\n| where AuthenticationRequirement == \"multiFactorAuthentication\"\n| summarize Retos = count(),\n    Denegados = countif(ResultType == 500121),\n    Aprobados = countif(ResultType == 0),\n    IPs = make_set(IPAddress)\n    by UserPrincipalName, bin(TimeGenerated, 10m)\n| where Retos >= 5 and Aprobados >= 1\n// Enriquecer: ¿la IP/ASN del aprobado tiene historial de 30 días para el usuario?"
  },
  {
   "id": "D2",
   "name": "Token replay sin login interactivo",
   "sev": "Alta",
   "sevc": "alert",
   "tech": "T1550.001 / T1539",
   "det": "DET0185 · DET0338",
   "asset": "Sesión y refresh token",
   "src": "SigninLogs + AADNonInteractiveUserSignInLogs",
   "fields": "SessionId, UniqueTokenIdentifier, IPAddress, AutonomousSystemNumber, DeviceDetail, UserAgent",
   "signal": "Uso no interactivo de tokens desde una IP sin login interactivo del usuario.",
   "corr": "Misma SessionId en IPs/ASNs distintos en menos de 1 hora; seguirla en Exchange y Graph con linkable identifiers.",
   "fp": "VPN corporativas, cambio wifi ↔ 4G, proxies SSE.",
   "resp": "Revocar sesiones (invalida refresh tokens); bloquear IP vía Conditional Access; evaluar Token Protection.",
   "analogy": "Alguien usando tu pase después de que entraste.",
   "q": "let interactivos = SigninLogs\n    | where TimeGenerated > ago(1d)\n    | summarize by UserPrincipalName, IPAddress;\nAADNonInteractiveUserSignInLogs\n| where TimeGenerated > ago(1h)\n| summarize by SessionId, UserPrincipalName, IPAddress\n| join kind=leftanti interactivos on UserPrincipalName, IPAddress\n| summarize IPsSinLogin = make_set(IPAddress) by SessionId, UserPrincipalName\n// Excluir ASNs corporativos conocidos (VPN/SSE), no todo lo no interactivo"
  },
  {
   "id": "D3",
   "name": "Consent OAuth riesgoso tras sign-in sospechoso",
   "sev": "Alta",
   "sevc": "alert",
   "tech": "T1528 Steal Application Access Token",
   "det": "DET0515",
   "asset": "Buzón y archivos vía Graph",
   "src": "AuditLogs + inventario de service principals",
   "fields": "OperationName, TargetResources, ConsentAction.Permissions, InitiatedBy",
   "signal": "Consent de usuario a app nueva con scopes de lectura amplia y offline_access.",
   "corr": "Consent dentro de 2 horas de un sign-in con riesgo medio/alto del mismo usuario; publisher no verificado.",
   "fp": "Apps de productividad legítimas, pilotos de TI.",
   "resp": "Revocar el grant; deshabilitar el service principal de la app; revisar su actividad en OfficeActivity / Graph.",
   "analogy": "Permiso para que una app use tu llave.",
   "q": "let riesgo = dynamic([\"Mail.Read\", \"Mail.ReadWrite\", \"Files.Read.All\", \"offline_access\"]);\nAuditLogs\n| where OperationName == \"Consent to application\"\n| extend Usuario = tostring(InitiatedBy.user.userPrincipalName)\n| extend Scopes = tostring(TargetResources)   // en producción: parsear modifiedProperties\n| where Scopes has_any (riesgo)\n| join kind=inner (\n    SigninLogs | where RiskLevelDuringSignIn in (\"medium\", \"high\")\n  ) on $left.Usuario == $right.UserPrincipalName\n// + app vista por primera vez en el tenant / publisher no verificado"
  },
  {
   "id": "D4",
   "name": "Primera operación sensible de una identidad de máquina",
   "sev": "Crítica",
   "sevc": "crit",
   "tech": "T1078.004 Cloud Accounts · T1098 Account Manipulation",
   "det": "DET0546 · DET0402",
   "asset": "Suscripción Azure y storage",
   "src": "AADServicePrincipalSignInLogs + AzureActivity",
   "fields": "ServicePrincipalId, IPAddress, OperationNameValue, Caller, ResourceId",
   "signal": "Un SP ejecuta listKeys o roleAssignments/write por primera vez en 30 días.",
   "corr": "IP del sign-in del SP coincide con la de una sesión de usuario riesgosa.",
   "fp": "Pipelines CI/CD nuevos, cambios aprobados (gestionar como excepciones con vencimiento).",
   "resp": "Rotar secret del SP y access keys (coordinando con el dueño); revisar role assignments; migrar a managed identity.",
   "analogy": "Empleado interno con llaves propias haciendo algo que nunca hizo.",
   "q": "let sensibles = dynamic([\n  \"microsoft.storage/storageaccounts/listkeys/action\",\n  \"microsoft.authorization/roleassignments/write\"]);\nlet historial = AzureActivity\n  | where TimeGenerated between (ago(30d) .. ago(1h))\n  | summarize by Caller, OperationNameValue = tolower(OperationNameValue);\nAzureActivity\n| where TimeGenerated > ago(1h)\n| extend OperationNameValue = tolower(OperationNameValue)\n| where OperationNameValue in (sensibles)\n| join kind=leftanti historial on Caller, OperationNameValue\n// + correlacionar IP del SP (AADServicePrincipalSignInLogs) con IPs de usuarios riesgosos"
  },
  {
   "id": "D5",
   "name": "Lectura masiva de storage con AccountKey",
   "sev": "Crítica",
   "sevc": "crit",
   "tech": "T1530 Data from Cloud Storage · T1567 / T1537",
   "det": "DET0578",
   "asset": "Datos financieros",
   "src": "StorageBlobLogs + OfficeActivity + flujo de red",
   "fields": "OperationName, AuthenticationType, CallerIpAddress, ResponseBodySize, ObjectKey",
   "signal": "GB leídos por 15 min sobre el p99 de 30 días de esa cuenta, con AccountKey desde IP externa.",
   "corr": "Misma IP o entidad vista en etapas previas de la cadena.",
   "fp": "Backups, ETL, auditorías programadas.",
   "resp": "Rotar keys; invalidar SAS; cerrar acceso de red público; preservar logs antes de que venza la retención.",
   "analogy": "Sacar cajas de la bodega.",
   "q": "let baseline = StorageBlobLogs\n  | where TimeGenerated between (ago(30d) .. ago(1d))\n  | where OperationName == \"GetBlob\"\n  | summarize GB = sum(ResponseBodySize) / 1e9 by AccountName, bin(TimeGenerated, 15m)\n  | summarize p99 = percentile(GB, 99) by AccountName;\nStorageBlobLogs\n| where TimeGenerated > ago(1h)\n| where OperationName == \"GetBlob\"\n| summarize GB = sum(ResponseBodySize) / 1e9, Blobs = dcount(ObjectKey)\n    by AccountName, CallerIpAddress, AuthenticationType, bin(TimeGenerated, 15m)\n| join kind=inner baseline on AccountName\n| where GB > p99 and AuthenticationType == \"AccountKey\"\n// Misma lógica sobre OfficeActivity (FileDownloaded) por usuario"
  }
 ],
 "playbook": [
  {
   "phase": "Contener",
   "time": "0–30 min",
   "color": "cyan",
   "actions": [
    "Revocar sesiones del usuario (invalida refresh tokens).",
    "Revocar el grant OAuth y deshabilitar el service principal de la app.",
    "Rotar el secret del SP comprometido; avisar al dueño del pipeline antes.",
    "Rotar access keys del storage usando la key secundaria; invalidar SAS.",
    "Preservar logs relevantes (exportar o extender retención)."
   ]
  },
  {
   "phase": "Investigar",
   "time": "30 min – 4 h",
   "color": "violet",
   "actions": [
    "Dimensionar blast radius: correos, archivos y blobs leídos.",
    "Buscar persistencia: métodos MFA nuevos, reglas de reenvío, credenciales agregadas a otras apps.",
    "Pivotear por SessionId / UniqueTokenIdentifier, no solo por IP.",
    "Revisar otras identidades que usaron la misma IP o ASN."
   ]
  },
  {
   "phase": "Erradicar",
   "time": "Día 1",
   "color": "alert",
   "actions": [
    "Reset de contraseña con re-registro de MFA verificado.",
    "Eliminar apps OAuth maliciosas y sus permisos del tenant.",
    "Retirar el secret del SP y migrar a managed identity si aplica.",
    "Restringir user consent a publishers verificados + admin consent workflow."
   ]
  },
  {
   "phase": "Recuperar y aprender",
   "time": "Semana 1",
   "color": "ok",
   "actions": [
    "MFA resistente a phishing para roles sensibles.",
    "Token Protection / CAE donde aplique.",
    "Deshabilitar Shared Key en storage que no lo necesite.",
    "Convertir cada hallazgo en una detección nueva o mejorada."
   ]
  }
 ],
 "checklist": [
  {
   "g": "Visibilidad",
   "items": [
    "Ingiero AADNonInteractiveUserSignInLogs y AADServicePrincipalSignInLogs",
    "AuditLogs de Entra con retención ≥ 90 días",
    "MailItemsAccessed habilitado en buzones sensibles",
    "Diagnostic settings (StorageBlobLogs) en storage con datos críticos"
   ]
  },
  {
   "g": "Prevención",
   "items": [
    "User consent restringido a publishers verificados",
    "Admin consent workflow habilitado",
    "MFA resistente a phishing (FIDO2 / passkeys) en roles sensibles",
    "Token Protection y CAE evaluados"
   ]
  },
  {
   "g": "Contexto",
   "items": [
    "Inventario de service principals con dueño y expiración de secrets",
    "Managed identities donde sea posible en vez de secrets",
    "Shared Key deshabilitado donde no se usa",
    "Baseline por entidad (usuario, SP, storage)"
   ]
  },
  {
   "g": "Respuesta",
   "items": [
    "Playbook de revocación de sesiones probado",
    "Procedimiento para revocar grants OAuth",
    "Rotación de keys coordinada con dueños del negocio",
    "Tabletop del Caso Aurora realizado"
   ]
  }
 ],
 "qc": "// Correlación por pivote (conceptual)\nunion SigninLogs, AADNonInteractiveUserSignInLogs, AADServicePrincipalSignInLogs,\n      AuditLogs, AzureActivity, StorageBlobLogs\n| where TimeGenerated > ago(4h)\n| extend Pivote = coalesce(IPAddress, CallerIpAddress)\n| where Pivote in (ips_con_alerta)\n| summarize Fuentes = dcount(Type), Entidades = make_set(Identity) by Pivote\n| where Fuentes >= 3   // → abrir caso AURORA-001\n// Mejor pivote que la IP: SessionId / UniqueTokenIdentifier (linkable identifiers)"
};
