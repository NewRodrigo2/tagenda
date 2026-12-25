# T/Agenda

PWA para que una persona registre manualmente sus lecturas de presión arterial y pulso, y mostrar el historial en pantalla durante una cita médica, sin exportarlo ni transmitirlo. La aplicación no diagnostica ni sustituye la atención de profesionales de salud.

## Alcance
- Diseñada para Android moderno e instalable como PWA.
- Captura manual para funcionar con cualquier tensiómetro, sin Bluetooth.
- Registro de sistólica, diastólica y pulso; fecha y hora se asignan automáticamente al guardar.
- Historial de lecturas, con opciones para corregirlas o eliminarlas mediante confirmación.
- Datos cifrados y almacenados únicamente en el dispositivo: no hay cuentas, sincronización, acceso médico remoto ni exportación.
- Acceso con PIN numérico de cuatro dígitos; biometría opcional si el dispositivo la admite.

## Experiencia
La interfaz prioriza pocos pasos, botones grandes, texto legible y alto contraste. Usa azul oscuro para navegación, turquesa para acciones principales y verde, amarillo y rojo para los estados. Cada estado se acompaña con texto o icono, no solo con color.

La aplicación está pensada para registrar una lectura en menos de 15 segundos.

## Estados visuales
Los rangos aprobados se aplican según las Decisiones 003, 005, 009–011 y 018–019 de [`MEMORIA-PROYECTO.md`](MEMORIA-PROYECTO.md):

- Aplicar los pares conjuntivos de D003 según D018. Cuando sistólica ≥140 y diastólica ≥90, el estado es rojo (D019), salvo que una regla aislada aplique. Los cruces restantes sin regla aprobada quedan pendientes.
- Hipertensión sistólica aislada, con diastólica menor de 90 mmHg: sistólica 140–159 mmHg, amarillo; 160 mmHg o más, rojo.
- Hipertensión diastólica aislada (sistólica ≤139 mmHg y diastólica ≥90 mmHg): diastólica de 90 mmHg, verde; 91–95 mmHg, amarillo; 96 mmHg o más, rojo (Decisiones 009–011).

El estado rojo muestra **“Requiere revisión médica”**. Los colores son una referencia visual, no un diagnóstico ni una alerta de urgencia. El pulso no modifica la clasificación.

## Privacidad y PIN
El PIN se solicita al abrir la aplicación y después de cinco minutos sin uso. Tras cinco intentos fallidos, el acceso se bloquea durante treinta segundos. Si se olvida el PIN, reiniciar la aplicación borra permanentemente las lecturas locales; no existe recuperación ni copia externa. El reinicio requiere confirmación.

## No incluido
- Diagnóstico o recomendaciones de tratamiento.
- Bluetooth, chat, videollamadas o alertas de urgencia.
- Cuentas, sincronización, panel médico remoto o exportación de datos.

## Tecnología
Frontend con HTML, CSS y JavaScript; PWA instalable y utilizable localmente. Los detalles de implementación del almacenamiento cifrado y compatibilidad se documentarán y verificarán durante el desarrollo.

## Documentación
- [Alcance y arquitectura](DOC-001.md)
- [Especificación funcional](DOC-002.md)
- [Seguridad y almacenamiento](DOC-003.md)
- [Reglas y matriz de clasificación](DOC-004.md)
- [Memoria histórica](MEMORIA-PROYECTO.md)






## Implementación inicial
La primera PWA está implementada con HTML, CSS y JavaScript sin dependencias externas. Incluye PIN, lecturas cifradas locales, captura, edición, eliminación, historial y funcionamiento offline mediante Service Worker cuando se sirve desde un origen seguro.

Para verla en un navegador de escritorio desde esta carpeta, inicia un servidor estático local (por ejemplo, `node dev-server.cjs`) y abre `http://localhost:8000`. Para instalarla en Android y usarla offline hace falta servirla desde HTTPS; todavía no se ha publicado.

