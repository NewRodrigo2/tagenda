# T/Agenda — Pendientes de documentación

**Propósito:** reunir las decisiones necesarias antes de cerrar la especificación y comenzar la implementación. Ningún punto marcado pendiente debe resolverse por inferencia. Al aprobar una decisión de producto, registrar una nueva entrada en `MEMORIA-PROYECTO.md` sin reescribir decisiones históricas y actualizar los documentos afectados.

## A. Clasificación de presión — bloquea DOC-004

- [x] **A1. Definir presión diastólica aislada.** Resuelto por D011: sistólica ≤139 mmHg y diastólica ≥90 mmHg.
- [x] **A2. Definir precedencia cuando las reglas se solapan.** Resuelto por D011: en la condición diastólica aislada prevalecen D009/D010 sobre D003.
- [x] **A3. Resolver presión diastólica extrema con sistólica no elevada.** Resuelto por D011: 139/110 se clasifica rojo como diastólica aislada.
- [x] **A4. Resolver presión sistólica extrema con diastólica baja.** D005 resuelve 180/79 como rojo por hipertensión sistólica aislada.

- [x] **A6. Definir si se aceptan valores decimales.** D012 establece que no se aceptan; los tres valores deben ser enteros.
- [ ] **A7. Completar y aprobar la matriz exhaustiva** de casos y resultados esperados antes de implementar la clasificación.

## B. Entrada de lecturas — bloquea validación de DOC-002

- [x] **B1. Rangos técnicos de presión y pulso.** D013 resuelve sistólica (50–250 mmHg) y diastólica (40–150 mmHg); D014 resuelve pulso (40–200 latidos por minuto), todos inclusivos.
- [x] **B2. Formatos de entrada.** D012/D015 resuelven enteros con máximo de tres cifras; D016 fija mmHg para presión y latidos por minuto para pulso; D017 permite y normaliza ceros iniciales.
- [ ] **B3. Valores extremos o improbables:** decidir si se rechazan, se advierten o se aceptan, y definir sus mensajes. No inferir límites clínicos.
- [ ] **B4. Errores de validación:** texto exacto, ubicación y comportamiento accesible.

## C. Accesibilidad y criterios medibles — DOC-002

- [ ] **C1. Tamaños mínimos** de texto y controles táctiles.
- [ ] **C2. Objetivo de contraste** y estándar de referencia, si se adopta alguno.
- [ ] **C3. Comportamiento de foco, teclado y lector de pantalla** para formularios, errores, historial y diálogos de confirmación.
- [ ] **C4. Método de evaluación** con usuarios y condiciones para verificar la meta de captura en menos de 15 segundos.

## D. Seguridad y almacenamiento — bloquea diseño técnico de DOC-003

- [ ] **D1. Modelo de amenazas y nivel de protección esperado:** confirmar los escenarios que el producto pretende cubrir y las limitaciones que se comunicarán.
- [ ] **D2. Diseño criptográfico:** seleccionar KDF, parámetros calibrados, sal, cifrado autenticado, formato de datos y estrategia de gestión/rotación de claves tras evaluación técnica en navegadores Android objetivo.
- [ ] **D3. PIN frente a ataques offline:** definir qué protección adicional se espera y aceptar/documentar que un PIN de cuatro cifras conserva baja entropía.
- [ ] **D4. Bloqueo de intentos:** decidir qué persiste al cerrar o reiniciar navegador/app y documentar manipulación posible del reloj y almacenamiento local.
- [ ] **D5. Biometría:** decidir si queda fuera del lanzamiento hasta superar prueba de viabilidad en dispositivos y navegadores objetivo. El PIN debe seguir siendo alternativa.
- [ ] **D6. Persistencia web:** estrategia de caché del Service Worker, actualización de recursos y tratamiento de secretos.
- [ ] **D7. Datos y versiones:** migraciones de IndexedDB, compatibilidad de esquemas y recuperación ante interrupciones o corrupción.
- [ ] **D8. Desalojo y borrado:** comportamiento y mensajes cuando el navegador/sistema elimina almacenamiento; borrado de datos y claves al reiniciar.
- [ ] **D9. Verificación de seguridad:** pruebas y revisión necesarias antes de hacer afirmaciones de seguridad.

## E. Fechas e historial — DOC-002/DOC-003

- [ ] **E1. Zona horaria y cambios del reloj del dispositivo:** definir cómo se guarda y presenta la fecha/hora de cada lectura, incluidos cambios de zona horaria o de reloj.

## F. Orden de trabajo

1. Aprobar la matriz de DOC-004 y resolver los casos aún abiertos.
2. Resolver B1–B4 y C1–C4 para cerrar la especificación funcional.
3. Resolver D1–D9 y E1 para completar el diseño de seguridad y persistencia.
4. Registrar decisiones aprobadas en la memoria, actualizar documentos y revisar su coherencia.
5. Comenzar implementación solo con las reglas funcionales bloqueantes aprobadas y las decisiones de seguridad necesarias para el diseño elegido.

## Respuestas del propietario

Anotar aquí fecha, identificador del pendiente, decisión elegida y cualquier condición. Si se pospone, indicar responsable o evidencia que falta; no convertir una opción provisional en regla aprobada.








