MEMORIA-PROYECTO.md
Consejo de proyecto: guarda este archivo como la "fuente de verdad" histórica. Cada vez que tomemos una decisión importante, añadiremos una nueva entrada "Decisión XXX" sin modificar las anteriores, para conservar el contexto y la trazabilidad.

Proyecto
Monitor de Presión Arterial para Seguimiento Personal

Propósito del documento
Registrar todas las decisiones relevantes del proyecto para comprender:
    • Qué se decidió.
    • Por qué se decidió.
    • Cuándo se decidió.
    • Qué impacto tiene la decisión.
Este documento es la memoria histórica oficial del proyecto.

Decisión 001
Nombre
Captura manual de lecturas.
Descripción
Las mediciones serán introducidas manualmente por el paciente.
Motivo
Permitir el uso de cualquier tensiómetro existente.
Impacto
    • Sin dependencia de fabricantes.
    • Sin dependencia de Bluetooth.
    • Menor coste para el paciente.
Estado
APROBADA

Decisión 002
Nombre
Priorizar simplicidad extrema.
Descripción
La aplicación estará optimizada para personas con poca experiencia tecnológica.
Motivo
Facilitar la adopción por adultos mayores.
Impacto
    • Botones grandes.
    • Texto grande.
    • Pocas pantallas.
    • Menos clics.
Estado
APROBADA

Decisión 003
Nombre
Establecer umbrales para el color de la etiqueta
Descripción
Las etiquetas aparecen de forma discreta a un costado de la cifra registrada.
Motivo
Que el paciente tenga una guía visual, no es una alerta ni una recomendación de acción.
Óptima (<120 y <80, verde); normal (120–129 y/o 80–84, verde); normal alta/fronteriza (130–139 y/o 85–89, amarillo);
HAS grado 1 (140–159 y/o 90–99, rojo); grado 2 (160–179 y/o 100–109, rojo); grado 3 (≥180 y/o ≥110, rojo).
Estado
APROBADA

Decisión 004
Nombre
Establecer umbrales para pulso
Descripción
El pulso no modifica el color de las etiquetas.
Motivo
Mantener simplicidad visual.
Estado
APROBADA

Decisión 005
Nombre
Clasificación por color de hipertensión sistólica aislada.
Descripción
La hipertensión sistólica aislada se define cuando la presión diastólica se mantiene por debajo de 90 mmHg, y al mismo tiempo la sistólica de 140–159 mmHg la etiqueta es amarillo.
cuando en hipertensión sistólica aislada la diastólica se mantiene por debajo de 90 mmHg y sistólica de 160 mmHg o más la etiqueta es rojo.
Motivo
Aplicar el grado sistólico para distinguir la prioridad visual cuando la diastólica es <90 mmHg.
Estado
APROBADA

Decisión 006
Nombre
Acceso a la aplicación mediante PIN sencillo y biometría opcional.
Descripción
La aplicación utilizará un PIN numérico de cuatro dígitos, con teclado grande y entrada única en pantalla de desbloqueo. El usuario podrá configurar el PIN repitiendo el valor una vez en el primer uso. La aplicación pedirá desbloqueo al abrirse y después de cinco minutos sin uso. La biometría, como huella o reconocimiento facial, podrá utilizarse como alternativa si el dispositivo la admite.
Motivo
Proteger las lecturas sin añadir una barrera tecnológica compleja para personas con poca experiencia digital.
Impacto
    • Primer acceso con una configuración breve y confirmación del PIN.
    • Desbloqueo rápido con cuatro cifras o biometría.
    • Bloqueo temporal de treinta segundos después de cinco intentos fallidos.
    • Restauración del acceso mediante reinicio controlado que conserve o exporte los datos disponibles.
    • El PIN protege el acceso local, pero no reemplaza el cifrado ni el respaldo seguro.
Estado
APROBADA

Decisión 007
Nombre
Identidad visual y textos de T/Agenda.
Descripción
La PWA se llamará T/Agenda. Tendrá una interfaz limpia y serena, con botones grandes, cifras destacadas y sin alarmas sonoras. El icono combinará una letra “T” sencilla con una línea de pulso dentro de un cuadrado redondeado, sin cruz médica. La navegación usará azul oscuro y las acciones principales turquesa; verde, amarillo y rojo se reservarán para los estados. Cada estado se comunicará también con texto o icono, no solo mediante el color. Los textos propuestos incluyen “Registrar lectura”, “Guardar”, “Editar lectura” y “¿Eliminar esta lectura? Esta acción no se puede deshacer”. El estado rojo mostrará “Requiere revisión médica”, sin sugerir urgencia.
Motivo
Hacer la aplicación reconocible, accesible y fácil de usar, evitando una apariencia o lenguaje que sugiera diagnóstico médico.
Impacto
    • La identidad y el estilo visual se aplicarán de forma consistente en la PWA y su icono.
    • El significado de los estados será comprensible sin depender únicamente de la percepción del color.
    • La confirmación de eliminación dejará clara la consecuencia irreversible.
Estado
APROBADA

Decisión 008
Nombre
Borrado local de datos al olvidar el PIN.
Descripción
Si el usuario olvida el PIN, podrá reiniciar la aplicación y configurarla de nuevo, pero el proceso borrará permanentemente las lecturas almacenadas en el dispositivo. No habrá sincronización, exportación ni recuperación de las lecturas. El reinicio y borrado requerirán una confirmación clara.
Motivo
Mantener la privacidad de los datos cifrados en el dispositivo sin introducir cuentas, claves de recuperación o servicios externos.
Impacto
    • Olvidar el PIN implica perder las lecturas guardadas.
    • El usuario recibirá una advertencia explícita antes de confirmar el borrado.
    • Esta decisión sustituye la opción de conservar o exportar datos al restablecer el acceso mencionada en el impacto de la Decisión 006.
Estado
APROBADA

Decisión 009
Nombre
Clasificación por color de hipertensión diastólica aislada.
Descripción
Cuando una lectura corresponda a hipertensión diastólica aislada, la etiqueta será amarilla si la presión diastólica es de 91 a 95 mmHg, y roja si es de 96 mmHg o más.
Motivo
Distinguir visualmente la hipertensión diastólica aislada de las lecturas en que se elevan conjuntamente las presiones sistólica y diastólica.
Impacto
    • La presión diastólica de 91–95 mmHg corresponde a amarillo en hipertensión diastólica aislada.
    • La presión diastólica de 96 mmHg o más corresponde a rojo en hipertensión diastólica aislada.
    • El estado rojo solo mostrará “Requiere revisión médica”; no constituye diagnóstico ni alerta de urgencia.
Estado
APROBADA

Decisión 010
Nombre
Clasificación de presión diastólica aislada de 90 mmHg.
Descripción
Cuando una lectura corresponda a hipertensión diastólica aislada y la presión diastólica sea exactamente 90 mmHg, la etiqueta será verde.
Motivo
Completar el umbral entre las lecturas con presión diastólica de hasta 90 mmHg y las que reciben una etiqueta amarilla desde 91 mmHg.
Impacto
    • La presión diastólica aislada de 90 mmHg se mostrará en verde.
    • Junto con la Decisión 009, queda definido el color de las lecturas diastólicas aisladas para 90 mmHg o más.
Estado
APROBADA