# T/Agenda — Informe de auditoría documental
## Fase 1 · Etapa 1

**Estado:** Auditoría realizada; correcciones pendientes de aprobación cuando afecten decisiones de producto o seguridad.

## 1. Documentos revisados

- `AGENTE.md`: instrucciones para IA y programadores.
- `DOC-001.md`: alcance y arquitectura.
- `MEMORIA-PROYECTO.md`: registro histórico de decisiones 001–010.
- `README.md`: presentación y alcance del producto.

## 2. Conclusión ejecutiva

Los cuatro documentos describen un producto consistente en sus objetivos principales: PWA para Android moderno, captura manual de presión arterial y pulso, historial local, acceso mediante PIN, privacidad local y ausencia de diagnóstico médico. La memoria de decisiones es la referencia histórica y debe conservarse íntegra.

La documentación es suficiente para orientar el proyecto, pero todavía no constituye una especificación técnica lista para implementar cifrado, autenticación y clasificación sin decisiones adicionales.

## 3. Hallazgos

### H-01 — Precedencia de las reglas de clasificación
**Severidad:** Alta  
La Decisión 003 define rangos conjuntos usando expresiones “y/o”, mientras que las Decisiones 005, 009 y 010 introducen excepciones para presión sistólica y diastólica aisladas. `AGENTE.md`, `DOC-001.md` y `README.md` remiten a esas decisiones, pero no especifican una tabla completa de precedencia ni todos los predicados que determinan cuándo una elevación es “aislada”.

**Riesgo:** dos implementaciones pueden clasificar de forma distinta ciertos pares sistólica/diastólica, especialmente en combinaciones fronterizas.

**Propuesta:** en la siguiente etapa elaborar una matriz exhaustiva de entradas y resultados; solicitar aprobación de los casos no cubiertos. No cambiar umbrales aprobados durante esta auditoría.

### H-02 — Decisión 006 y Decisión 008
**Severidad:** Media; contradicción histórica ya resuelta  
El impacto original de la Decisión 006 menciona conservar o exportar datos al restablecer el acceso. La Decisión 008 declara expresamente que sustituye esa opción y establece borrado permanente sin recuperación, sincronización ni exportación.

**Resolución documental:** la Decisión 008 prevalece. `AGENTE.md`, `DOC-001.md` y `README.md` ya reflejan correctamente el comportamiento vigente. No reescribir la Decisión 006; conservar la aclaración histórica de la Decisión 008.

### H-03 — Seguridad del PIN y cifrado
**Severidad:** Crítica  
Los documentos exigen cifrado local y que el PIN no se almacene en texto plano, pero no definen el diseño criptográfico completo. Un PIN de cuatro dígitos tiene baja entropía; derivar una clave directamente del PIN no elimina por sí solo el riesgo de ataques offline si un atacante obtiene los datos cifrados y sus parámetros.

**Propuesta:** DOC-003 debe especificar el modelo de amenazas, derivación de claves con parámetros calibrados, sal aleatoria, cifrado autenticado, manejo de claves, protección contra intentos, borrado y límites de seguridad. No prometer protección absoluta. Evaluar cuidadosamente si Web Crypto, IndexedDB y las capacidades del navegador satisfacen el diseño.

### H-04 — Bloqueo temporal de intentos
**Severidad:** Alta  
El bloqueo de treinta segundos está definido funcionalmente, pero no se explica cómo se conserva frente a reinicio del navegador, manipulación del reloj o modificación del almacenamiento. Un contador implementado solo en JavaScript no debe describirse como una barrera fuerte contra un atacante con acceso técnico al dispositivo.

**Propuesta:** documentar el alcance real de la protección y las limitaciones del almacenamiento local; diseñar y probar el control antes de afirmar que resiste manipulación.

### H-05 — Biometría en PWA
**Severidad:** Alta  
La biometría se define como opcional, pero no existe todavía una solución técnica especificada para vincular una autenticación biométrica con la liberación segura de la clave de cifrado. La disponibilidad de WebAuthn o de autenticadores de plataforma no garantiza por sí misma ese comportamiento.

**Propuesta:** tratar biometría como una capacidad condicionada a una prueba de viabilidad en los dispositivos y navegadores objetivo. Mantener el PIN como alternativa. No incluirla como requisito de lanzamiento hasta verificarla.

### H-06 — Persistencia local y modo sin conexión
**Severidad:** Media  
Se indica uso local y funcionamiento sin conexión, pero faltan decisiones sobre estrategia de caché del Service Worker, actualización de versiones, migraciones de datos y comportamiento ante eliminación de almacenamiento del navegador.

**Propuesta:** documentar en DOC-003 y en la especificación técnica el ciclo de vida de datos, la persistencia, las actualizaciones y los límites de almacenamiento. No asumir que “local” significa que los datos nunca pueden ser eliminados por el sistema.

### H-07 — Compartir el historial durante una consulta
**Severidad:** Baja  
El propósito menciona revisar el historial para compartirlo durante una consulta, mientras que la exportación está excluida.

**Propuesta:** aclarar que “compartirlo” significa mostrar el historial en la pantalla del dispositivo durante la consulta, sin exportar ni transmitir archivos.

### H-08 — Validación de lecturas
**Severidad:** Media  
Se exige validar entradas, pero no se han especificado rangos permitidos, tratamiento de ceros, límites de longitud, unidades, valores extremos ni mensajes de error.

**Propuesta:** definir reglas de validación en DOC-002 antes de implementar. Los límites clínicos y los límites técnicos de entrada deben distinguirse; no inferir valores no aprobados.

### H-09 — Accesibilidad y criterios de aceptación
**Severidad:** Media  
Se mencionan botones grandes, contraste y captura en menos de quince segundos, pero faltan criterios verificables de tamaño, contraste, foco, etiquetas accesibles y pruebas con usuarios.

**Propuesta:** incorporar criterios medibles en DOC-002 y en el plan de pruebas, sin imponer estándares no acordados como si ya estuvieran aprobados.

## 4. Coherencia entre documentos

| Tema | AGENTE | DOC-001 | MEMORIA | README | Resultado |
|---|---|---|---|---|---|
| PWA Android | Sí | Sí | Implícito | Sí | Coherente |
| Captura manual | Sí | Sí | D001 | Sí | Coherente |
| PIN de 4 dígitos | Sí | Sí | D006 | Sí | Coherente |
| Bloqueo 5 intentos/30 s | Sí | Sí | D006 | Sí | Coherente |
| Cifrado local | Sí | Sí | D006/D008 | Sí | Falta diseño técnico |
| Sin exportación/recuperación | Sí | Sí | D008 | Sí | Coherente |
| Reglas de color | Sí | Sí | D003/D005/D009/D010 | Sí | Falta precedencia exhaustiva |
| Biometría opcional | Sí | Sí | D006 | Sí | Falta viabilidad técnica |
| Historial en consulta | Sí | Sí | — | Sí | Aclarar “mostrar en pantalla” |

## 5. Jerarquía documental recomendada

1. `MEMORIA-PROYECTO.md`: registro histórico de decisiones aprobadas. No reescribir decisiones históricas.
2. `AGENTE.md`: instrucciones operativas vigentes para IA y programadores. Debe reflejar las decisiones aprobadas más recientes.
3. `DOC-001.md`: alcance y arquitectura de alto nivel.
4. `DOC-002.md`: especificación funcional detallada.
5. `DOC-003.md`: seguridad, almacenamiento y modelo de amenazas.
6. `DOC-004.md`: reglas de clasificación y matriz de casos.
7. `README.md`: presentación pública/interna resumida y enlaces a documentación.

Si una decisión posterior aprobada cambia una regla, se añade una nueva entrada a la memoria y luego se actualizan los documentos operativos afectados.

## 6. Correcciones editoriales recomendadas

- Usar consistentemente “lectura” para un registro individual.
- Aclarar en README y DOC-001 que el historial se muestra en pantalla durante la consulta; no se exporta.
- Mantener la frase “Requiere revisión médica” como texto de estado, sin diagnóstico ni alerta de urgencia.
- Evitar afirmar que el cifrado, la biometría o el bloqueo son seguros hasta que se hayan implementado y probado.
- Añadir referencias explícitas a DOC-002, DOC-003 y DOC-004 cuando estén aprobados.

## 7. Decisiones que NO se han tomado en esta auditoría

- No se han cambiado umbrales médicos.
- No se ha elegido definitivamente PBKDF2, Argon2id ni otro KDF.
- No se ha aprobado una solución biométrica.
- No se han definido rangos numéricos de validación.
- No se ha añadido exportación, sincronización, servidor ni acceso remoto.
- No se ha alterado ninguna decisión histórica.

## 8. Recomendación de cierre de etapa

La auditoría documental queda realizada. Antes de editar los originales con cambios sustantivos, se recomienda que el propietario del proyecto apruebe los hallazgos y sus propuestas. Las correcciones puramente editoriales y las aclaraciones que no cambien el comportamiento pueden incorporarse al actualizar los documentos.

**Siguiente etapa:** Fase 1, Etapa 2 — cerrar las reglas de clasificación mediante una matriz completa y aprobación explícita de los casos fronterizos.
