# T/Agenda — Pendientes de documentación

**Propósito:** reunir las decisiones necesarias antes de cerrar la especificación y comenzar la implementación. Ningún punto marcado pendiente debe resolverse por inferencia. Al aprobar una decisión de producto, registrar una nueva entrada en `MEMORIA-PROYECTO.md` sin reescribir decisiones históricas y actualizar los documentos afectados.

## A. Clasificación de presión — bloquea DOC-004

- [x] **A1. Definir presión diastólica aislada.** Resuelto por D011: sistólica ≤139 mmHg y diastólica ≥90 mmHg.
- [x] **A2. Definir precedencia cuando las reglas se solapan.** Resuelto por D011: en la condición diastólica aislada prevalecen D009/D010 sobre D003.
- [x] **A3. Resolver presión diastólica extrema con sistólica no elevada.** Resuelto por D011: 139/110 se clasifica rojo como diastólica aislada.
- [x] **A4. Resolver presión sistólica extrema con diastólica baja.** D005 resuelve 180/79 como rojo por hipertensión sistólica aislada.

- [x] **A6. Definir si se aceptan valores decimales.** D012 establece que no se aceptan; los tres valores deben ser enteros.
- [x] **A7. Completar la matriz.** D023 aprueba dejar sin clasificación los cruces que no coinciden con D003, D005, D011 o D019; ver `MATRIZ-EXAHUSTIVA.md`.

## B. Entrada de lecturas — bloquea validación de DOC-002

- [x] **B1. Rangos técnicos de presión y pulso.** D013 resuelve sistólica (50–250 mmHg) y diastólica (40–150 mmHg); D014 resuelve pulso (40–200 latidos por minuto), todos inclusivos.
- [x] **B2. Formatos de entrada.** D012/D015 resuelven enteros con máximo de tres cifras; D016 fija mmHg para presión y latidos por minuto para pulso; D017 permite y normaliza ceros iniciales.
- [x] **B3. Valores fuera de rango:** D023 y D029 resuelven rechazar valores fuera de los límites técnicos y también lecturas con diastólica igual o mayor que sistólica; no se aplican otros filtros de plausibilidad.
## B3 — respuesta final del propietario
Se rechazan valores fuera de los límites técnicos y lecturas con diastólica igual o mayor que sistólica. El resto de los valores dentro de rango se aceptan sin otros filtros internos (D023, D029).
- [x] **B4. Errores de validación:** texto exacto, ubicación y comportamiento accesible.

## C. Accesibilidad y criterios medibles — DOC-002

- [x] **C1. Tamaños mínimos** de texto y controles táctiles.
- [x] **C2. Objetivo de contraste** y estándar de referencia, si se adopta alguno.
- [x] **C3. Comportamiento de foco, teclado y lector de pantalla** para formularios, errores, historial y diálogos de confirmación.
- [x] **C4. Método de evaluación** con usuarios y condiciones para verificar la meta de captura en menos de 15 segundos.

## D. Seguridad y almacenamiento — bloquea diseño técnico de DOC-003

- [x] **D1. Modelo de amenazas y nivel de protección esperado:** confirmar los escenarios que el producto pretende cubrir y las limitaciones que se comunicarán.
- [x] **D2. Diseño criptográfico:** seleccionar KDF, parámetros calibrados, sal, cifrado autenticado, formato de datos y estrategia de gestión/rotación de claves tras evaluación técnica en navegadores Android objetivo.
- [x] **D3. PIN frente a ataques offline:** definir qué protección adicional se espera y aceptar/documentar que un PIN de cuatro cifras conserva baja entropía.
- [x] **D4. Bloqueo de intentos:** decidir qué persiste al cerrar o reiniciar navegador/app y documentar manipulación posible del reloj y almacenamiento local.
- [x] **D5. Biometría:** decidir si queda fuera del lanzamiento hasta superar prueba de viabilidad en dispositivos y navegadores objetivo. El PIN debe seguir siendo alternativa.
- [x] **D6. Persistencia web:** estrategia de caché del Service Worker, actualización de recursos y tratamiento de secretos.
- [x] **D7. Datos y versiones:** migraciones de IndexedDB, compatibilidad de esquemas y recuperación ante interrupciones o corrupción.
- [x] **D8. Desalojo y borrado:** comportamiento y mensajes cuando el navegador/sistema elimina almacenamiento; borrado de datos y claves al reiniciar.
- [x] **D9. Verificación de seguridad:** pruebas y revisión necesarias antes de hacer afirmaciones de seguridad.

## E. Fechas e historial — DOC-002/DOC-003

- [x] **E1. Zona horaria y cambios del reloj del dispositivo:** definir cómo se guarda y presenta la fecha/hora de cada lectura, incluidos cambios de zona horaria o de reloj.

**Aplazado a una actualización posterior (D027):** detectar teléfonos más lentos que el Galaxy A51 y mostrar avisos o adaptar su comportamiento. La primera versión usa el parámetro fijo de D026.

## F. Orden de trabajo

1. Implementar la salida sin clasificación para los cruces aprobados por D023.
2. B1–B4 y C1–C4 están documentados; aplicar la validación y el criterio de mediana de DOC-002.
3. Usar el parámetro PBKDF2 fijo de D026 para el A51 de referencia y ejecutar las comprobaciones D9 antes de hacer afirmaciones de seguridad.
4. Registrar decisiones aprobadas en la memoria, actualizar documentos y revisar su coherencia.
5. Comenzar implementación solo con las reglas funcionales bloqueantes aprobadas y las decisiones de seguridad necesarias para el diseño elegido.

## Respuestas del propietario

Anotar aquí fecha, identificador del pendiente, decisión elegida y cualquier condición. Si se pospone, indicar responsable o evidencia que falta; no convertir una opción provisional en regla aprobada.

FECHA: 22/12/2026
# RESPUESTA B4

Texto exacto de error (claros, sin tecnicismos ni diagnóstico):
Campo incompleto/vacío: "Ingresa un valor entero para continuar."
Decimales o caracteres no válidos: "Solo se admiten números enteros, sin decimales."
Más de tres dígitos: "Escribe hasta tres cifras."
Fuera de rango (con unidades de D016):
Sistólica: "La presión sistólica debe estar entre 50 y 250 mmHg."
Diastólica: "La presión diastólica debe estar entre 40 y 150 mmHg."
Pulso: "El pulso debe estar entre 40 y 200 latidos por minuto."
Ubicación: Debajo del campo afectado (y un resumen breve arriba del formulario solo si hay más de un error al intentar guardar), manteniendo visible la etiqueta y la unidad (mmHg o latidos por minuto). No guardar el registro inválido.
Comportamiento accesible: Asociar el mensaje al <input> con aria-describedby, marcar aria-invalid="true", anunciar el error con role="alert" o aria-live="assertive" al enviar, conservar lo que el usuario ya tecleó (tras normalizar ceros iniciales al guardar/mostrar) y mover el foco al primer campo con error.


## RESPUESTAS c1 -C4

Para **T/Agenda** —con enfoque en personas mayores, botones grandes, alto contraste, PIN de 4 dígitos, semántica azul oscuro/turquesa y estados verde/amarillo/rojo con texto o icono adicional—, **umbrales medibles, compatibilidad con el escalado del sistema Android y pruebas en consulta real**.

* **C1. Tamaños mínimos de texto y controles táctiles**
* **Decisión:** Texto base mínimo de **18 px** (o `1.125rem` / escalable con `rem` para respetar el tamaño de fuente del sistema Android), lecturas de presión/pulso en **28–36 px** con `font-variant-numeric: tabular-nums`, y controles táctiles de al menos **56 × 56 dp/px** (con **≥12 px** de separación entre acciones destructivas como eliminar y guardar). El teclado del PIN debe tener teclas amplias de borde a borde sin encoger el campo activo.
* **Limitación:** Verificar que fuentes grandes no rompan el encuadre en pantallas compactas de Android sin desbordamiento horizontal ni ocultamiento de botones.

* **C2. Objetivo de contraste y estándar de referencia**
* **Decisión:** Adoptar **WCAG 2.1/2.2 nivel AA** como piso obligatorio: relación **≥4.5:1** para texto normal y **≥3:1** para texto grande (≥18 pt / ≥24 px o ≥14 pt negrita), bordes de campos, iconos de estado y foco visible. Mantener la paleta acordada (azul oscuro para navegación, turquesa para acciones, verde/amarillo/rojo para estados) ajustando tonos si hace falta para no depender solo del color.
* **Comunicación:** Registrar en `DOC-002.md` los pares cromáticos validados (incluyendo estados deshabilitados y etiquetas de texto/icono como “Requiere revisión médica”).

* **C3. Comportamiento de foco, teclado y lector de pantalla**
* **Decisión:** Orden de tabulación/foco lógico y visible (`outline` de alto contraste), `inputmode="numeric"` o teclado propio accesible para enteros sin decimales (normalizando `080 → 80`), mensajes de error en regiones vivas (`aria-live="polite"`/`assertive"`) asociados al campo con `aria-describedby`, y **foco atrapado + retorno al disparador** en diálogos de confirmación (eliminar lectura, reiniciar PIN por olvido) y bloqueo de 30 segundos.
* **Verificación:** Validar etiquetas de historial (fecha/hora, sistólica, diastólica, pulso y estado textual) con TalkBack en Chrome/PWA Android.

* **C4. Método de evaluación con usuarios y condiciones para verificar la meta de captura**
* **Decisión:** Medir el tiempo de captura en **menos de 15 segundos** desde la pantalla de registro lista (con la app ya desbloqueada; el desbloqueo por PIN o inactividad se mide aparte) hasta guardar una lectura válida, usando una muestra que incluya **personas mayores** (con y sin gafas, y en condiciones de iluminación de consulta/hogar).
* **Criterio de aceptación:** Registrar mediana y percentil 90 del tiempo, tasa de errores de validación (fuera de 50–250 / 40–150 / 40–200 o decimales) y completitud sin ayuda en tareas de registrar, corregir y eliminar con confirmación.

## RESPUESTAS D1 -D9 

* **D1. Modelo de amenazas y nivel de protección esperado**
* **Decisión:** Cubrir exposición casual en pantalla/consulta y lectura accidental del almacenamiento en reposo con la app bloqueada; **no** cubrir un atacante con acceso físico/forense prolongado al dispositivo ni compromiso del sistema operativo.
* **Comunicación:** Documentar en `DOC-003.md` y en la pantalla de información que es protección local para uso cotidiano, no seguridad de grado forense ni diagnóstico médico.

* **D2. Diseño criptográfico**
* **Decisión:** **KDF:** PBKDF2-HMAC-SHA256 con parámetros calibrados en Android objetivo (sin congelar el hilo al abrir/desbloquear); **Sal:** aleatoria por bóveda/registro; **Cifrado autenticado:** AES-GCM (con IV/nonce único por operación); **Formato:** sobre versionado (`v`, `kdf`, `params`, `salt`, `iv`, `ct`).
* **Gestión/rotación:** Clave de sesión solo en memoria (se limpia al bloquear o tras 5 min de inactividad); al cambiar PIN, re-envolver la clave de bóveda (DEK) sin perder lecturas; al olvidar PIN, borrado irreversible tras confirmación.

* **D3. PIN frente a ataques offline**
* **Decisión:** Aceptar explícitamente que un PIN de 4 dígitos tiene baja entropía (10,000 combinaciones) y no resiste ataques offline exhaustivos si alguien extrae la bóveda/claves.
* **Mitigación:** Combinar derivación con material local en el dispositivo (cuando aplique), exigir bloqueo por intentos en la interfaz y prohibir logs/telemetría de PIN o lecturas.

* **D4. Bloqueo de intentos**
* **Decisión:** Persistir en almacenamiento local el contador de fallos y el sello/marca de bloqueo de **30 segundos tras 5 intentos** para que cerrar o reiniciar la PWA no resetee el conteo.
* **Limitación:** Documentar que un usuario con acceso a herramientas de desarrollo o al reloj del sistema puede alterar `localStorage`/`IndexedDB` o adelantar/atrasar la hora; el bloqueo en cliente es disuasorio, no criptográfico.

* **D5. Biometría**
* **Decisión:** Queda **fuera del lanzamiento (NO IMPLEMENTAR)** hasta superar una prueba formal de viabilidad en los dispositivos y navegadores Android objetivo; el PIN numérico de 4 dígitos sigue siendo el único mecanismo de desbloqueo en esta etapa.
* **Comunicación:** Indicar en `DOC-003.md` y en la interfaz que el acceso biométrico no está habilitado en la versión actual, evitando prometer compatibilidad o seguridad no verificada.

* **D6. Persistencia web**
* **Decisión:** Cachear únicamente el *app shell* y recursos estáticos necesarios para funcionar offline; **nunca** guardar PIN, claves derivadas ni lecturas en texto plano dentro de caché, URLs, `console.log` o analítica.
* **Actualización:** Estrategia controlada de versión de caché con activación limpia para no mezclar scripts viejos con la lógica de descifrado.

* **D7. Datos y versiones**
* **Decisión:** Esquema de `IndexedDB` con versión explícita y funciones de migración idempotentes (por ejemplo, migrando sobres cifrados de `v1` a `v2` sin reescribir a texto plano).
* **Recuperación:** Si un registro falla la autenticación GCM o queda truncado por corte de energía, aislarlo/marcarlo como corrupto con aviso claro en lugar de tumbar todo el historial.

* **D8. Desalojo y borrado**
* **Decisión:** Detectar bóveda ausente o vaciada por presión de almacenamiento del navegador y mostrar un mensaje neutro explicando que los datos locales ya no están disponibles (sin ofrecer recuperación ni sincronización).
* **Reinicio por olvido de PIN:** Exigir confirmación explícita de pérdida permanente y borrar stores de `IndexedDB`, metadatos de bloqueo y claves en memoria.

* **D9. Verificación de seguridad**
* **Decisión:** Antes de declarar seguridad o compatibilidad, ejecutar pruebas automatizadas (validación de rangos, bloqueo 5/30 s, rechazo ante alteración GCM, migraciones) y pruebas manuales en los navegadores/dispositivos Android objetivo (incluyendo ciclo de vida, inactividad de 5 min y reinicio de bóveda).

* E1. Zona horaria y cambios del reloj del dispositivo

Decisión: Al guardar cada lectura, registrar timestamp_utc (instante en UTC) y, si es útil para auditoría local, conservar tz_offset_min o zona IANA de referencia; al mostrar el historial en consulta, formatear siempre a la zona horaria vigente del teléfono. No bloquear el guardado por cambios de reloj ni alterar retroactivamente registros ya cifrados.

Limitación: Sin reloj externo ni sincronización, un ajuste manual del reloj del dispositivo puede desplazar el orden visual de las lecturas o afectar la medición local del bloqueo de 30 segundos (coherente con D4); documentarlo en DOC-003.md / DOC-004.md en lugar de inventar correcciones automáticas.















## Decisiones añadidas durante la implementación
- [x] **D028.** Rechazar lecturas con diastólica mayor que sistólica. Sustituida en lo relativo a la igualdad por D029.
- [x] **D029.** Rechazar lecturas con diastólica igual o mayor que sistólica. Aplicado en captura y edición; registros anteriores incompatibles se conservan marcados como no válidos.
