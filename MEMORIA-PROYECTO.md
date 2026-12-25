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
Decisión 011
Nombre
Definición y precedencia de hipertensión diastólica aislada.
Descripción
Se considera hipertensión diastólica aislada cuando la presión sistólica es de 139 mmHg o menos y la presión diastólica es de 90 mmHg o más. En estos casos prevalece la clasificación de presión diastólica aislada sobre los rangos generales de la Decisión 003: diastólica de exactamente 90 mmHg, verde; de 91 a 95 mmHg, amarillo; de 96 mmHg o más, rojo.
Motivo
Precisar la condición de hipertensión diastólica aislada y evitar discrepancias entre la clasificación general y las reglas específicas de las Decisiones 009 y 010.
Impacto
    • La condición de sistólica de 139 mmHg o menos incluye las lecturas clasificadas como hipertensión diastólica aislada.
    • Para estas lecturas, las Decisiones 009 y 010 prevalecen sobre la Decisión 003.
    • Una sistólica de 140 mmHg o más no cumple esta definición de hipertensión diastólica aislada.
Estado
APROBADA

Decisión 012
Nombre
Ingreso de lecturas con valores enteros.
Descripción
Los campos de presión sistólica, presión diastólica y pulso solo aceptarán valores enteros. No se aceptarán valores decimales.
Motivo
Mantener un formato de captura simple y coherente con los umbrales aprobados.
Impacto
    • La validación rechazará valores decimales en los tres campos.
    • No se requiere redondeo para la clasificación.
Estado
APROBADA

Decisión 013
Nombre
Rangos técnicos de entrada para presión arterial.
Descripción
La presión sistólica aceptará números enteros de 50 a 250 mmHg, inclusive. La presión diastólica aceptará números enteros de 40 a 150 mmHg, inclusive.
Motivo
Definir límites técnicos para validar la captura y evitar entradas fuera de los rangos aprobados para la aplicación.
Impacto
    • Se rechazarán valores sistólicos menores de 50 o mayores de 250 mmHg.
    • Se rechazarán valores diastólicos menores de 40 o mayores de 150 mmHg.
    • Los límites son de entrada y no modifican los umbrales de clasificación visual.
Estado
APROBADA

Decisión 014
Nombre
Rango técnico de entrada para pulso.
Descripción
El pulso aceptará números enteros de 40 a 200 latidos por minuto, inclusive.
Motivo
Definir un límite técnico para validar la captura del pulso.
Impacto
    • Se rechazarán valores de pulso menores de 40 o mayores de 200 latidos por minuto.
    • Este rango es de entrada; el pulso no modifica la clasificación de color (Decisión 004).
Estado
APROBADA

Decisión 015
Nombre
Longitud máxima de los valores de entrada.
Descripción
Los valores de sistólica, diastólica y pulso se introducirán como números enteros de hasta tres cifras. No se aceptarán más de tres dígitos en ningún campo.
Motivo
Mantener una captura breve y acotada, acorde con los rangos técnicos definidos.
Impacto
    • Cada campo limita la entrada a un máximo de tres cifras.
    • Se mantienen los rangos aprobados en D013 y D014 y el rechazo de decimales de D012.
Estado
APROBADA

Decisión 016
Nombre
Unidades de los valores de lectura.
Descripción
La presión sistólica y la presión diastólica se expresarán en milímetros de mercurio (mmHg). El pulso se expresará en latidos por minuto.
Motivo
Hacer explícitas las unidades de captura y presentación de cada medición.
Impacto
    • Mostrar mmHg para sistólica y diastólica.
    • Mostrar latidos por minuto para pulso.
Estado
APROBADA

Decisión 017
Nombre
Normalización de ceros iniciales en lecturas.
Descripción
Se permitirán ceros iniciales en la captura de sistólica, diastólica y pulso. Al guardar y mostrar el valor, se eliminarán los ceros iniciales no significativos; por ejemplo, 080 se guarda y presenta como 80.
Motivo
Facilitar la entrada sin conservar formatos numéricos redundantes.
Impacto
    • Los ceros iniciales no cambian el valor numérico validado.
    • Se mantiene el máximo de tres cifras introducidas y los rangos establecidos.
Estado
APROBADA

Decisión 018
Nombre
Aclaración de los pares de umbrales de la Decisión 003.
Descripción
En la Decisión 003, la expresión «y/o» en los pares de rangos es un error tipográfico. Cada par se lee en el orden sistólica y diastólica, y ambas condiciones deben cumplirse simultáneamente. Por ejemplo, normal corresponde a sistólica 120–129 mmHg y diastólica 80–84 mmHg.
Motivo
Aclarar que los intervalos de sistólica y diastólica están emparejados y evitar que un solo valor active una categoría general.
Impacto
    • Los pares de D003 se interpretan con conjunción «y».
    • Las excepciones D005 y D009–D011 mantienen su precedencia ya aprobada.
    • Las combinaciones que no coincidan con un par de D003 ni con una excepción quedan sin regla aprobada hasta una decisión posterior.
Estado
APROBADA

Decisión 019
Nombre
Clasificación roja para elevación conjunta.
Descripción
Cuando una lectura presenta presión sistólica de 140 mmHg o más y presión diastólica de 90 mmHg o más, la etiqueta será roja. Primero se evalúan las reglas de hipertensión sistólica aislada (D005) y diastólica aislada (D009–D011); si una aplica, se usa esa regla aislada.
Motivo
Definir los pares con ambas presiones elevadas aunque las cifras se encuentren en bandas de grado distintas, y completar los ejemplos 140/100, 170/95 y 250/150.
Impacto
    • Las lecturas que cumplen ambos límites son rojas, salvo una excepción aislada aplicable.
    • 250/150 cumple el par de grado 3 de D003 y es roja.
Estado
APROBADA

Decisión 020
Nombre
Validación y accesibilidad de captura.
Descripción
Aplicar los mensajes de error, ubicación y comportamiento accesible aprobados en B4 de PENDIENTES.md. Adoptar los objetivos C1–C3 de tamaño y escalado de controles, contraste WCAG 2.2 AA, foco lógico/visible, asociación y anuncio de errores y manejo accesible de diálogos. Para evaluar la captura, medir desde el formulario listo hasta guardar, con participantes mayores, reportando mediana, p90, errores y finalización sin ayuda.
Motivo
Convertir las necesidades de accesibilidad y validación en criterios verificables para la implementación.
Impacto
    • No guardar una lectura inválida; mostrar errores claros bajo el campo y enfocar el primero inválido.
    • Verificar escalado, contraste, TalkBack y confirmaciones en Android objetivo.
    • La meta de captura es menos de 15 segundos; queda por definir qué estadístico determina aprobación.
Estado
APROBADA

Decisión 021
Nombre
Modelo de amenazas y diseño inicial de seguridad.
Descripción
Aplicar los requisitos y elecciones de seguridad consolidados en DOC-003: protección local cotidiana, PBKDF2-HMAC-SHA-256 calibrado, AES-GCM con nonce único, sobres versionados, clave de sesión en memoria, PIN de cuatro cifras con baja entropía, bloqueo persistente disuasorio, biometría fuera del lanzamiento, caché solo de app shell y almacenamiento/migraciones cifrados.
Motivo
Definir una base técnica de privacidad local sin presentar la protección como absoluta o forense.
Impacto
    • La seguridad y compatibilidad deben probarse antes de afirmarse.
    • El alcance no cubre dispositivo comprometido ni ataques offline exhaustivos al PIN.
    • Quedan detalles de implementación por medir y cerrar, incluidos alcance de la sal KDF y parámetros concretos de derivación.
Estado
APROBADA

Decisión 022
Nombre
Registro y visualización de fecha/hora.
Descripción
Guardar el instante de cada lectura en UTC (`timestamp_utc`) y mostrarlo en la zona horaria vigente del teléfono. No bloquear guardado ni modificar registros históricos ante cambios del reloj del dispositivo.
Motivo
Mantener un instante consistente y explicar los límites de un reloj local sin sincronización externa.
Impacto
    • Un ajuste manual puede afectar el orden visual y el bloqueo local de 30 segundos.
Estado
APROBADA

Decisión 023
Nombre
Cobertura de cruces sin regla y validación de rangos técnicos.
Descripción
Las combinaciones de presión que no coinciden con D003, D005, D011 ni la regla conjunta D019 quedan sin clasificación. Para captura, se aceptan todos los valores enteros dentro de los límites técnicos aprobados y se rechazan los que queden fuera; no se añaden filtros internos de plausibilidad.
Motivo
Evitar clasificar por inferencia las combinaciones no definidas y mantener una validación de entrada clara.
Impacto
    • Los cruces marcados sin clasificación en MATRIZ-EXAHUSTIVA.md no reciben color.
    • No se rechazan valores por “improbables” si están dentro de los rangos técnicos aprobados.
Estado
APROBADA

Decisión 024
Nombre
Criterio temporal de aceptación de captura.
Descripción
La mediana del tiempo para guardar una lectura válida debe ser menor de 15 segundos, medido desde el formulario listo con la aplicación desbloqueada. Reportar también el percentil 90, pero este no es umbral de aprobación.
Motivo
Convertir la meta de rapidez en un criterio medible sin mezclar el tiempo de captura con el desbloqueo.
Impacto
    • Medir mediana, p90, errores y completitud sin ayuda con las condiciones indicadas en DOC-002.
Estado
APROBADA

Decisión 025
Nombre
Sal de derivación por bóveda.
Descripción
Usar una sal aleatoria por bóveda para la derivación de clave del PIN. AES-GCM mantiene un nonce/IV único por operación de cifrado.
Motivo
Definir el alcance de la sal y separar su función del nonce de cada cifrado.
Impacto
    • Mantener la sal con los parámetros versionados del sobre cifrado.
    • Calibrar y documentar el número de iteraciones de PBKDF2 en Android objetivo antes de implementar.
Estado
APROBADA

Decisión 026
Nombre
Iteraciones iniciales de PBKDF2 calibradas en Galaxy A51.
Descripción
Configurar PBKDF2-HMAC-SHA-256 con 800,000 iteraciones como parámetro inicial. En la prueba local del Galaxy A51 (Android 10, Chrome 142), 600,000 iteraciones dieron mediana de 286 ms (máximo 299 ms) y 800,000 dieron mediana de 378 ms (máximo 383 ms), con tres mediciones por ajuste.
Motivo
Elegir un coste por encima de la referencia de 600,000 iteraciones de OWASP, manteniendo menos de 0.4 segundos en el dispositivo medido.
Impacto
    • El sobre versionado debe guardar el conteo para que pueda actualizarse.
    • Antes de lanzamiento, repetir mediciones en el dispositivo Android más lento que se incluya entre los objetivos y verificar tiempos bajo condiciones normales de uso.
    • El PIN de cuatro dígitos continúa siendo vulnerable a búsqueda offline exhaustiva; más iteraciones no cambian ese límite.
Estado
APROBADA

Decisión 027
Nombre
Detección de teléfonos más lentos aplazada.
Descripción
La primera versión usará 800,000 iteraciones PBKDF2 calibradas en el Galaxy A51 de referencia. La detección de dispositivos más lentos y cualquier aviso o ajuste específico se aplazan a una actualización posterior.
Motivo
Mantener el alcance inicial centrado en el teléfono Android de referencia y evitar detección de hardware en esta etapa.
Impacto
    • No identificar ni adaptar automáticamente la cantidad de iteraciones por modelo/dispositivo en la primera versión.
    • Si se amplía el conjunto de teléfonos soportados, revisar rendimiento y seguridad antes de cambiar la política.
Estado
APROBADA

Decisión 028
Nombre
Relación válida entre presión sistólica y diastólica.
Descripción
Rechazar toda lectura cuya presión diastólica sea mayor que la sistólica. La igualdad entre ambos valores no se rechaza por esta regla.
Motivo
La presión diastólica no puede ser mayor que la sistólica para una lectura admisible en T/Agenda.
Impacto
    • Aplicar la regla tanto al registrar como al editar una lectura.
    • Mostrar el error junto al campo de presión diastólica y no guardar la lectura.
    • Las combinaciones rechazadas por esta regla no reciben clasificación.
Estado
APROBADA

Decisión 029
Nombre
Presión diastólica estrictamente menor que la sistólica.
Descripción
Rechazar toda lectura cuya presión diastólica sea igual o mayor que la sistólica. Esta decisión ajusta el criterio de D028, que permitía la igualdad.
Motivo
El propietario confirma que la diastólica debe ser estrictamente menor que la sistólica para aceptar una lectura.
Impacto
    • Aplicar al registrar y editar lecturas; mostrar el error en el campo diastólico y no guardar.
    • Las lecturas almacenadas anteriormente que incumplen esta regla se conservan, pero se identifican como no válidas y no reciben clasificación hasta que se corrijan o eliminen.
Estado
APROBADA
