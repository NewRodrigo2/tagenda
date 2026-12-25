# AGENTE.md — Instrucciones para la IA

## Propósito
T/Agenda es una PWA para Android moderno que permite a una persona registrar manualmente su presión arterial y pulso, y mostrar el historial en pantalla durante una consulta, sin exportarlo ni transmitirlo. La app no diagnostica ni sustituye atención médica.

## Producto y alcance
- Mantén la experiencia sencilla: pocos pasos, botones grandes, texto legible y alto contraste.
- Registra manualmente sistólica, diastólica y pulso. Asigna fecha y hora automáticamente al guardar.
- Permite corregir y eliminar lecturas existentes; pide confirmación antes de eliminar.
- La app es para uso local en el dispositivo del paciente. No implementes acceso remoto para profesionales, cuentas, servidor de datos, sincronización ni exportación.
- Guarda las lecturas cifradas en el dispositivo. Usa mecanismos criptográficos estándar y APIs seguras; no inventes algoritmos ni guardes el PIN en texto plano.
- Usa un PIN numérico de cuatro dígitos y teclado grande. Pídelo al abrir y tras cinco minutos de inactividad. La biometría es opcional, solo si está disponible y se verifica su compatibilidad en el dispositivo; el PIN debe seguir siendo una alternativa.
- Tras cinco intentos fallidos, bloquea el acceso durante treinta segundos.
- Si se olvida el PIN, explica que reiniciar borrará permanentemente las lecturas locales y exige confirmación antes de hacerlo. No ofrezcas recuperación, sincronización ni exportación.
- El pulso no modifica el estado de color. El rojo muestra “Requiere revisión médica”; nunca lo presentes como diagnóstico ni como alerta de urgencia.
- Comunica cada estado con texto o icono además del color.
- Sigue la identidad acordada: nombre T/Agenda; estilo limpio y sereno; azul oscuro para navegación; turquesa para acciones; verde, amarillo y rojo para estados. El icono combina una “T” con una línea de pulso, sin cruz médica.

## Reglas de clasificación aprobadas
- Consulta DOC-004.md para los casos pendientes; no completes por inferencia reglas no aprobadas.
- Evalúa las reglas aisladas D005 y D009–D011 cuando apliquen; si sistólica ≥140 y diastólica ≥90, asigna rojo según D019. En los demás casos usa los pares conjuntivos de D003 según D018. No asignes color a cruces sin regla aprobada en DOC-004.md / MATRIZ-EXAHUSTIVA.md.
- Para hipertensión sistólica aislada, con diastólica menor de 90 mmHg: sistólica 140–159 mmHg es amarilla; 160 mmHg o más es roja (Decisión 005).
- Para hipertensión diastólica aislada (sistólica ≤139 mmHg y diastólica ≥90 mmHg): 90 mmHg es verde; 91–95 mmHg es amarilla; 96 mmHg o más es roja. En esos casos prevalecen las Decisiones 009–011 sobre D003.
- No conviertas colores en diagnósticos ni recomendaciones de tratamiento. Si encuentras un caso límite que no esté cubierto claramente, no inventes una regla: consulta `MEMORIA-PROYECTO.md` y pide aclaración.

## Especificaciones
- Consulta DOC-002.md para requisitos funcionales y pendientes de validación/accesibilidad.
- Consulta DOC-003.md para seguridad, almacenamiento y límites de las protecciones locales.

## Seguridad y privacidad
- No envíes lecturas ni PIN fuera del dispositivo. No registres datos médicos o credenciales en logs, analítica o telemetría.
- No afirmes que la app o la biometría son seguras o compatibles sin verificarlo en los navegadores Android objetivo.
- Explica con claridad las consecuencias irreversibles, especialmente el borrado de datos al restablecer el PIN.

## Reglas de implementación
- Respeta el stack y los patrones que existan en el repositorio. Antes de añadir dependencias, comprueba si hacen falta.
- Mantén la compatibilidad con Android moderno y la instalación como PWA; no amplíes el alcance a iOS o escritorio sin autorización.
- Valida entradas enteras de hasta tres cifras, sin decimales; permite y normaliza ceros iniciales al guardar/mostrar (080 → 80): sistólica 50–250 mmHg, diastólica 40–150 mmHg y pulso 40–200 latidos por minuto, inclusive (Decisiones 012–017). No guardes lecturas incompletas o inválidas; la diastólica debe ser menor que la sistólica (D028, D029). Muestra errores claros y accesibles.
- Añade o actualiza pruebas para los comportamientos que cambies y ejecuta las comprobaciones pertinentes.
- Registra en `MEMORIA-PROYECTO.md` las nuevas decisiones de producto aprobadas por el usuario, con el siguiente número disponible y sin reescribir decisiones históricas.
- Si este archivo contradice una decisión posterior aprobada, prevalece la decisión posterior y actualiza las instrucciones para mantenerlas coherentes.


