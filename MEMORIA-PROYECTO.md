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
La presión diastólica se mantiene por debajo de 90 mmHg, y al mismo tiempo la sistólica de 140–159 mmHg es amarillo y la sistólica de 160 mmHg o más es rojo.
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