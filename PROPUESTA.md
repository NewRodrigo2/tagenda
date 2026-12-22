
# **2. Problemas que recomiendo resolver**

Aquí es donde considero que podemos mejorar considerablemente el proyecto.

## **A. Clasificación de la presión arterial**

Prioridad alta

Este es el punto que más atención necesita.

Actualmente existen cuatro decisiones relacionadas con la clasificación:

- Decisión 003: rangos generales.
- Decisión 005: hipertensión sistólica aislada.
- Decisión 009: hipertensión diastólica aislada.
- Decisión 010: presión diastólica aislada de 90 mmHg.

El problema no es que las decisiones sean necesariamente incompatibles, sino que falta una tabla de precedencia que indique qué regla debe aplicarse primero.

Por ejemplo:

| Sistólica | Diastólica | Situación          |
| --------- | ---------- | ------------------ |
| 145       | 85         | Sistólica aislada  |
| 135       | 92         | Diastólica elevada |
| 145       | 95         | Ambas elevadas     |
| 120       | 90         | Diastólica aislada |

Hay que definir formalmente las condiciones y los límites para que dos programadores no obtengan resultados diferentes.

**Mi propuesta:** crear una única función de clasificación, independiente de la interfaz, acompañada de pruebas para todos los límites numéricos.

No modificaría los valores aprobados sin tu autorización.

## **B. Seguridad del PIN y cifrado**

Prioridad crítica

Los documentos establecen correctamente que los datos deben permanecer cifrados en el dispositivo.

Pero hay una cuestión técnica importante: un PIN de cuatro dígitos tiene solamente 10,000 combinaciones posibles.

Por eso, no basta con cifrar los datos y guardar un PIN protegido.

Mi propuesta técnica:

- Utilizar Web Crypto API.
- Cifrar las lecturas mediante AES-GCM.
- Derivar la clave a partir del PIN utilizando PBKDF2 con una sal aleatoria y parámetros adecuados.
- Almacenar los datos cifrados en IndexedDB.
- No almacenar el PIN ni la clave de cifrado en texto plano.
- Mantener el control de intentos fallidos y bloqueo temporal.
- Verificar el comportamiento real en Android y Chrome.

Hay una limitación importante: el bloqueo de treinta segundos implementado solamente en JavaScript no constituye una protección sólida frente a alguien que tenga acceso técnico al almacenamiento del navegador.

También debemos verificar cómo implementar correctamente la biometría. No asumiría que cualquier dispositivo Android permite utilizarla directamente desde una PWA.

## **C. Almacenamiento y pérdida de información**

Prioridad alta

Hay una decisión que considero correcta desde el punto de vista de privacidad: no ofrecer recuperación del PIN.

Sin embargo, debemos explicar al usuario que:

- Desinstalar o restablecer la aplicación puede provocar pérdida de información.
- El almacenamiento del navegador puede estar sujeto a políticas de eliminación.
- El cifrado no equivale a una copia de seguridad.
- No existe recuperación de las lecturas.

La ausencia de exportación es una decisión aprobada, por lo que no la cambiaría unilateralmente.

## **D. Falta de especificaciones funcionales**

Los documentos explican qué queremos construir, pero todavía no detallan suficientemente cómo debe comportarse cada pantalla.

Necesitamos especificar:

- Primer inicio y configuración del PIN.
- Pantalla de desbloqueo.
- Registro de una lectura.
- Validación de cifras.
- Guardado y confirmación.
- Historial cronológico.
- Edición y eliminación.
- Bloqueo por inactividad.
- Restablecimiento de la aplicación.

Esto evitará que durante la programación tengamos que tomar decisiones improvisadas.

# **3. Mi mejor propuesta de arquitectura**

No complicaría el proyecto con frameworks pesados ni servidores.

Mantendría la arquitectura propuesta en DOC-001.

## **Arquitectura propuesta de T/Agenda**

**PWA T/Agenda**

Android · Chrome · Instalación local

**Interfaz**

HTML · CSS · JavaScript

**Seguridad**

PIN · Web Crypto API

**Clasificación**

Reglas independientes y pruebas

**Persistencia**

IndexedDB cifrada

**Almacenamiento local del dispositivo**

Sin servidor de datos · Sin cuentas · Sin transmisión de lecturas

### **Organización de archivos que recomiendo**

```
T-AGENDA/
│
├── index.html
│
├── manifest.json
├── service-worker.js
│
├── assets/
│   ├── icons/
│   └── images/
│
├── css/
│   ├── styles.css
│   ├── layout.css
│   └── components.css
│
├── js/
│   ├── app.js
│   ├── navigation.js
│   ├── auth.js
│   ├── encryption.js
│   ├── database.js
│   ├── readings.js
│   ├── classification.js
│   ├── validation.js
│   └── history.js
│
├── tests/
│   ├── classification.test.js
│   ├── validation.test.js
│   └── database.test.js
│
└── docs/
    ├── AGENTE.md
    ├── DOC-001.md
    ├── MEMORIA-PROYECTO.md
    └── README.md
```

La separación de módulos es importante: la clasificación no debe depender de los botones, las pantallas ni el almacenamiento.

Así podremos modificar una parte sin desestabilizar las demás.

# **4. La experiencia que propongo**

Mi recomendación es que la aplicación tenga cuatro pantallas principales.

[Daily UI Challenge (hype4 academy) - Part 2 by Abdulrahman TR on Dribbble](https://images.openai.com/static-rsc-4/_3sT2S6x4DdIK-SlcoKW5wjVHDRU4-HPvEGpiKjrtMohRN6oc9KRuXozVRf0eib36hG7ENDKlPQSUUKy_SxdfzSy5tf5xzHK91ALpGsUO5dxWXOD9tR5aBHvu6hlHr_1hOQeH8rSdLfFzh1BuQew_PgdSJZnYXGPfySsUaM3vEo?purpose=inline)

**1. Acceso**

PIN de cuatro cifras, teclado grande y biometría cuando sea viable.

[Beurer BM 81 Easy Lock Blood Pressure Monitor Online at Best Price | Lulu Qatar](https://images.openai.com/static-rsc-4/mwa14gNJ4KEZ6C7TNkXrM9SvQlDGDG3gNqzR-vEunR5W1OiPZxuq0XdeAUQUvn9PlwA_l5HLzI7DYuHqr374flI5JzML-TaCLr0SxsI_1IHnngI6unrK57NWFAiZXecT6ohMn7dJWNpoUtFTcMEUI28mXAq7dSklLzYjsR6y-6M?purpose=inline)

**2. Inicio**

Última lectura y acceso directo a registrar.

[Ramiz Nathani - Portfolio](https://images.openai.com/static-rsc-4/F77UrgpZ2_yNd0gMiC6qJ7k-U1QcPaamcG-vPQgpCMVXY4o-MEKHjCj-7dziZrJf_kQCzcM27omK9c9Zo3q8XO0W39mLIcp0MsP7E5TaVJbVhy-Yt34nDE7xt46xlNjPphELOVBP0lzut8CSWESncEPb1RCT2GPAW2wb-AbDEno?purpose=inline)

**3. Registrar**

Tres campos numéricos y botón guardar.

[Pressure XS Mini - Oxiline Official Store](https://images.openai.com/static-rsc-4/WN-zsc93kIV4Wh5qY0Vfwv8fqLqOeO8WGJB2Bvqfug7qv2JMH_8bbZlgVefvmctQp3jeMVWZupvNCxvjUgRpvh9yVayQIn6-D3w7XpyWSFI1b85_3Bp0F9Uo1kHhFGZS7Zw5JnjSvB9M7qxTP6jpf0IL-hr5w2FtpatUfzXJWkA?purpose=inline)

**4. Historial**

Lecturas ordenadas cronológicamente con edición y eliminación.

Estas imágenes son referencias conceptuales, no pantallas definitivas ni implementaciones del proyecto.

Una mejora que sí incorporaría es que, al consultar el historial, el usuario pueda mostrar una lectura y sus datos de forma clara al profesional médico, sin necesidad de exportar archivos.

# **5. Cambios que haría en la documentación**

Considero importante conservar tus documentos originales como registro histórico, pero establecer una jerarquía clara.

| Documento             | Función que recomiendo                                 |
| --------------------- | ------------------------------------------------------ |
| `AGENTE.md`           | Instrucciones obligatorias para la IA y programadores. |
| `DOC-001.md`          | Especificación funcional y arquitectura.               |
| `MEMORIA-PROYECTO.md` | Registro histórico inalterable de decisiones.          |
| `README.md`           | Presentación, instalación y descripción del proyecto.  |

Añadiría dos documentos:

**DOC-002.md — Especificación funcional**

Describiría cada pantalla, cada botón, cada validación y cada comportamiento esperado.

**DOC-003.md — Seguridad y almacenamiento**

Documentaría el cifrado, la gestión del PIN, el almacenamiento local, las limitaciones de seguridad y las pruebas de compatibilidad.

También establecería una regla: ninguna decisión histórica se elimina ni se reescribe. Las modificaciones se incorporan mediante nuevas decisiones numeradas.

# **6. Plan de desarrollo que seguiría**

No comenzaría programando todas las funcionalidades simultáneamente.

1. **Fase 1. Cerrar las especificaciones**
   - Resolver los límites de clasificación.
   - Definir los flujos de pantalla.
   - Definir validaciones.
   - Aprobar arquitectura.

   Primero
2. **Fase 2. Construir la interfaz**
   - Identidad visual.
   - Navegación.
   - Formulario de registro.
   - Historial.
   - Adaptación a Android.
3. **Fase 3. Implementar seguridad**
   - Configuración del PIN.
   - Cifrado.
   - Persistencia local.
   - Bloqueo por inactividad.
   - Restablecimiento controlado.
4. **Fase 4. Pruebas**
   - Pruebas de clasificación.
   - Pruebas de almacenamiento.
   - Pruebas de seguridad.
   - Pruebas en distintos dispositivos Android.
   - Pruebas sin conexión.
5. **Fase 5. Entrega**
   - Instalación como PWA.
   - Icono definitivo.
   - Manual de usuario.
   - Documentación técnica.

# **7. Tres decisiones que quiero resolver contigo**

Antes de modificar los documentos o comenzar el código, hay tres asuntos que considero importantes.

**1. Alcance de la aplicación**

¿Mantenemos el proyecto estrictamente dentro del MVP aprobado?

Sí, sin agregar funcionalidades nuevas.

Mantener el MVP, permitiendo mejoras de usabilidad.

**2. Presentación del historial**

¿Cómo prefieres que se visualicen las lecturas?

Lista cronológica sencilla.

Lista y gráfica de evolución.

Lista inicialmente y gráfica como complemento.

**3. Nivel de seguridad**

Seguridad equilibrada: PIN, cifrado y protección local.

Seguridad reforzada, aunque implique mayor complejidad.

Confirmar mis decisiones

## **Mi conclusión**

Creo que T/Agenda tiene potencial para convertirse en una aplicación muy útil, especialmente para personas mayores o con poca experiencia tecnológica.

Mi recomendación más importante es **no apresurarnos a escribir código todavía**. Primero debemos cerrar las especificaciones y resolver las ambigüedades de clasificación y seguridad.

Quiero conservar algo que considero especialmente valioso de tu proyecto: su sencillez. No necesitamos convertirlo en una plataforma médica compleja para conseguir una aplicación excelente.

Mi objetivo sería que T/Agenda sea pequeña, rápida, confiable, privada y fácil de utilizar. Y que cada decisión técnica tenga una justificación documentada.
