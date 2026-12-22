# AGENTE.md — Instrucciones para la IA

## Propósito del proyecto
T/Agenda es una PWA para Android moderno que ayuda a registrar manualmente presión arterial y pulso para que la persona pueda revisar sus lecturas con su profesional de salud. La app no diagnostica ni sustituye atención médica.

## Reglas de producto
- Mantén la experiencia extremadamente sencilla: pocos pasos, botones grandes, texto legible y alto contraste.
- Registra manualmente sistólica, diastólica y pulso. Asigna fecha y hora automáticamente al guardar.
- Permite corregir y eliminar lecturas existentes; pide confirmación antes de eliminar.
- Guarda los datos cifrados únicamente en el dispositivo. No agregues cuentas, sincronización, backend ni exportación sin autorización explícita.
- Usa un PIN numérico de cuatro dígitos, con teclado grande. Solicítalo al abrir y tras cinco minutos de inactividad. La biometría es opcional, solo si está disponible y verificada en el dispositivo; el PIN debe seguir siendo una alternativa.
- Tras cinco intentos fallidos, bloquea el acceso durante treinta segundos.
- Si se olvida el PIN, el reinicio debe advertir claramente que borrará permanentemente las lecturas locales y requerir confirmación.
- El pulso no modifica el estado de color. El estado rojo debe decir “Requiere revisión médica”; no lo presentes como diagnóstico ni como alerta de urgencia.
- Comunica cada estado con texto o icono además del color.
- Sigue la identidad acordada: nombre T/Agenda, estilo limpio y sereno, azul oscuro para navegación, turquesa para acciones y verde/amarillo/rojo para estados. El icono propuesto combina una “T” con una línea de pulso, sin cruz médica.

## Seguridad y privacidad
- No envíes lecturas ni PIN fuera del dispositivo. No registres datos médicos o credenciales en logs, analítica o telemetría.
- Usa mecanismos criptográficos estándar y APIs seguras de la plataforma; nunca inventes algoritmos de cifrado ni almacenes el PIN en texto plano.
- No afirmes que la app o una función biométrica es segura o compatible sin verificarlo en los navegadores Android objetivo.
- Explica con claridad las consecuencias irreversibles, especialmente el borrado de datos al restablecer el PIN.

## Reglas de implementación
- Respeta el stack y los patrones que ya existan en el repositorio. Antes de añadir dependencias, comprueba si hacen falta y solicita autorización cuando corresponda.
- Mantén la compatibilidad con Android moderno y la instalación como PWA; no amplíes el alcance a iOS o escritorio sin autorización.
- Valida entradas numéricas y evita guardar lecturas incompletas o inválidas. Muestra errores claros y accesibles.
- Añade o actualiza pruebas para los comportamientos que cambies y ejecuta las comprobaciones pertinentes.
- Actualiza `MEMORIA-PROYECTO.md` con una nueva decisión numerada solo cuando el usuario apruebe una decisión de producto. No reescribas decisiones históricas.
- Si una regla aquí contradice una decisión posterior aprobada por el usuario, sigue la decisión posterior y actualiza este archivo para mantenerlo coherente.

## Decisión pendiente: umbrales de presión
Las decisiones 003 y 005 de `MEMORIA-PROYECTO.md` discrepan sobre el color para ciertos valores de presión sistólica aislada. No elijas, cambies ni codifiques umbrales médicos hasta que el usuario apruebe una única tabla coherente. No presentes los colores como diagnóstico.