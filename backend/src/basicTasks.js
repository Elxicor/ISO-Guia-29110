// Criterios parafraseados de las tablas 6–9 y 15–20 de TCVN 10606-5-1-2:2014.
// PM = GP (Gestión del Proyecto); SI = IS (Implementación de Software).
// Fuente complementaria: https://luatminhkhue.vn/van-ban/tieu-chuan-quoc-gia-tcvn-10606-5-1-2-2014-iso-iec-tr-29110-5-1-2-2011-ve-ky-thuat-phan-mem-ho-so-vong-doi-cho-cac-to-chuc-rat-be-phan-5-1-2-huong-dan-quan-ly-va-ky-thuat-nhom-ho-so-chung-ho-so-co-ban.aspx
// La página contiene una discrepancia 2011/2012; no se afirma equivalencia íntegra.
const tasks = {
  'PM.1': [
    ['¿Se revisó el enunciado del trabajo?', 'Enunciado revisado', 'PM TL'],
    ['¿Se acordaron con el cliente las instrucciones de entrega de los productos previstos?', 'Plan del proyecto: entregas', 'PM CUS'],
    ['¿Se identificaron y documentaron las tareas para producir y revisar los entregables?', 'Plan del proyecto: tareas', 'PM TL'],
    ['¿Se estimó la duración de cada tarea?', 'Plan del proyecto: duraciones', 'PM TL'],
    ['¿Se identificaron recursos humanos, materiales, herramientas y necesidades de capacitación?', 'Plan del proyecto: recursos', 'PM TL'],
    ['¿Se asignaron integrantes del equipo con sus funciones y responsabilidades?', 'Plan del proyecto: composición del equipo', 'PM TL'],
    ['¿Se programaron fechas de inicio y fin considerando recursos y dependencias?', 'Cronograma de tareas', 'PM TL'],
    ['¿Se estimaron y documentaron esfuerzo y costo del proyecto?', 'Estimaciones de esfuerzo y costo', 'PM'],
    ['¿Se identificaron y documentaron riesgos del proyecto?', 'Registro de riesgos', 'PM TL'],
    ['¿Se documentó la estrategia de control de versiones?', 'Plan del proyecto: control de versiones', 'PM TL'],
    ['¿Se integraron los elementos de planificación en un único plan del proyecto?', 'Plan del proyecto integrado', 'PM'],
    ['¿El plan contiene descripción del producto, alcance, objetivos y entregables?', 'Plan del proyecto y enunciado del trabajo', 'PM TL'],
    ['¿Se verificó la viabilidad y coherencia del plan y se registraron las correcciones?', 'Resultado de verificación del plan', 'PM TL'],
    ['¿El cliente revisó el plan frente al enunciado del trabajo y registró su aceptación?', 'Acta de revisión del plan', 'PM CUS'],
    ['¿Se estableció el repositorio del proyecto según la estrategia de versiones?', 'Repositorio del proyecto', 'PM TL'],
  ],
  'PM.2': [
    ['¿Se supervisó la ejecución del plan y se registró el avance real?', 'Registro de estado', 'PM TL WT'],
    ['¿Se estimó el impacto de los cambios en costo, plazo y aspectos técnicos y se actualizó el plan cuando correspondía?', 'Solicitud de cambio evaluada; plan actualizado', 'PM TL'],
    ['¿Se revisaron con el equipo los problemas y riesgos y se siguieron los acuerdos hasta cerrarlos?', 'Actas de reuniones con el equipo', 'PM TL WT'],
    ['¿Se revisaron con el cliente los cambios que le afectan y se registraron acuerdos y ajustes al plan?', 'Actas con el cliente; solicitud aprobada', 'PM CUS TL WT'],
    ['¿Se realizaron copias de seguridad conforme a la estrategia de versiones?', 'Respaldo del repositorio', 'PM'],
    ['¿Se restauró el repositorio desde un respaldo cuando fue necesario?', 'Registro de restauración, si aplica', 'PM'],
  ],
  'PM.3': [
    ['¿Se compararon tareas, resultados, recursos, costos, fechas y riesgos reales con el plan?', 'Registro de estado evaluado', 'PM TL WT'],
    ['¿Se documentaron acciones para corregir desviaciones y se siguieron hasta su cierre?', 'Registro de correcciones', 'PM TL WT'],
    ['¿Se registraron y siguieron solicitudes de cambio ante desviaciones, riesgos o problemas relevantes?', 'Solicitudes de cambio', 'PM TL WT'],
  ],
  'PM.4': [
    ['¿Se formalizó la entrega conforme al plan y se obtuvo constancia de aceptación del cliente?', 'Acta de aceptación; configuración entregada', 'PM CUS'],
    ['¿Se actualizó el repositorio del proyecto con el producto aceptado?', 'Repositorio actualizado', 'PM'],
  ],
  'SI.1': [
    ['¿El equipo revisó el plan vigente y asumió sus responsabilidades de implementación?', 'Plan revisado por el equipo', 'PM TL WT'],
    ['¿Se preparó o actualizó el entorno de implementación?', 'Entorno de implementación', 'WT'],
  ],
  'SI.2': [
    ['¿Se distribuyeron las tareas de análisis según el plan y los roles del equipo?', 'Asignación de tareas', 'TL WT'],
    ['¿Se obtuvieron y documentaron requisitos desde fuentes identificadas?', 'Especificación de requisitos', 'AN CUS'],
    ['¿Se verificaron claridad, consistencia, completitud y posibilidad de probar los requisitos?', 'Resultado de verificación de requisitos', 'AN TL'],
    ['¿El cliente validó los requisitos, incluida la usabilidad de la interfaz cuando corresponde?', 'Resultado de validación; especificación validada', 'CUS AN'],
    ['¿Se preparó una versión preliminar de la guía de usuario cuando aplica?', 'Guía de usuario preliminar, si aplica', 'AN'],
    ['¿Se verificó la coherencia de la guía preliminar con los requisitos cuando aplica?', 'Resultado de verificación de la guía, si aplica', 'AN TL'],
    ['¿Se incorporaron a la línea base los requisitos validados y la guía preliminar cuando aplica?', 'Configuración de software', 'TL'],
  ],
  'SI.3': [
    ['¿Se asignaron las tareas de diseño conforme al plan vigente?', 'Asignación de tareas de diseño', 'TL AN DES'],
    ['¿El equipo de diseño revisó la especificación de requisitos validada?', 'Especificación de requisitos revisada', 'AN DES'],
    ['¿Se documentaron arquitectura, componentes, interfaces y diseño detallado con trazabilidad?', 'Diseño de software; registro de trazabilidad', 'AN DES'],
    ['¿Se verificó el diseño frente a los requisitos y la trazabilidad, corrigiendo hallazgos?', 'Resultado de verificación del diseño', 'AN DES'],
    ['¿Se definieron casos y procedimientos de prueba de integración a partir de requisitos y diseño?', 'Casos y procedimientos de prueba', 'DES'],
    ['¿Se verificó la coherencia de los casos y procedimientos de prueba con requisitos y diseño?', 'Resultado de verificación de pruebas', 'DES AN'],
    ['¿Se actualizó la trazabilidad para incluir los casos y procedimientos de prueba?', 'Registro de trazabilidad actualizado', 'DES'],
    ['¿Se incorporaron diseño, trazabilidad y pruebas verificadas a la configuración y repositorio?', 'Configuración de software; repositorio', 'TL'],
  ],
  'SI.4': [
    ['¿Se asignaron las tareas de construcción conforme al plan?', 'Asignación de tareas de construcción', 'TL PR'],
    ['¿Los programadores revisaron el diseño de software?', 'Diseño revisado', 'PR'],
    ['¿Se construyeron o actualizaron componentes conforme al diseño detallado?', 'Componentes de software', 'PR'],
    ['¿Se prepararon y ejecutaron pruebas unitarias contra el diseño?', 'Casos y resultados de pruebas unitarias', 'PR'],
    ['¿Se corrigieron los defectos detectados hasta satisfacer los criterios de prueba?', 'Componentes corregidos; resultados de repetición', 'PR'],
    ['¿Se actualizó la trazabilidad para los componentes construidos o modificados?', 'Registro de trazabilidad actualizado', 'PR'],
    ['¿Se integraron los componentes y la trazabilidad en la línea base de software?', 'Configuración de software', 'TL'],
  ],
  'SI.5': [
    ['¿Se asignaron las tareas de integración y pruebas conforme al plan?', 'Asignación de tareas', 'TL PR'],
    ['¿Se revisaron los procedimientos de prueba y se preparó el entorno de integración?', 'Entorno y procedimientos de prueba', 'PR'],
    ['¿Se integraron los componentes y se ajustaron los procedimientos de prueba cuando hizo falta?', 'Software integrado; procedimientos actualizados', 'PR'],
    ['¿Se ejecutaron las pruebas de integración y se documentaron sus resultados?', 'Informe de pruebas', 'PR CUS'],
    ['¿Se corrigieron defectos y se repitieron las pruebas hasta satisfacer los criterios previstos?', 'Informe de pruebas actualizado', 'PR'],
    ['¿Se actualizó la trazabilidad del software integrado cuando correspondía?', 'Registro de trazabilidad actualizado', 'PR'],
    ['¿Se documentó o actualizó la guía de operación cuando aplica?', 'Guía de operación, si aplica', 'PR'],
    ['¿Se verificó la guía de operación frente al software cuando aplica?', 'Resultado de verificación de la guía, si aplica', 'PR DES'],
    ['¿Se documentó o actualizó la guía de usuario cuando aplica?', 'Guía de usuario, si aplica', 'AN'],
    ['¿Se verificó la guía de usuario frente al software con el cliente cuando aplica?', 'Resultado de verificación de la guía, si aplica', 'AN CUS'],
    ['¿Se incorporaron software, pruebas, trazabilidad y guías verificadas a la línea base?', 'Configuración de software', 'TL'],
  ],
  'SI.6': [
    ['¿Se asignaron las responsabilidades de entrega conforme al plan?', 'Asignación de tareas de entrega', 'TL WT'],
    ['¿El responsable revisó la configuración de software a entregar?', 'Configuración revisada', 'DES'],
    ['¿Se redactó o actualizó la documentación de mantenimiento?', 'Documento de mantenimiento', 'DES'],
    ['¿Se verificó el documento de mantenimiento frente a la configuración?', 'Resultado de verificación de mantenimiento', 'DES TL'],
    ['¿Se incorporó la documentación de mantenimiento verificada a la línea base?', 'Configuración de software actualizada', 'TL'],
    ['¿Se realizó la entrega según las instrucciones acordadas?', 'Configuración de software entregada', 'TL'],
  ],
};

export const basicTasks = Object.entries(tasks).flatMap(([activity, rows]) => rows.map(([question, evidence, role], i) => {
  const code = `${activity}.${i + 1}`;
  return { id: `29110-5-1-2-${code}`, standard_id: '29110-5-1-2', code, question, evidence, role, section_id: activity.replace('PM', 'GP').replace('SI', 'IS'), sort_order: i + 1 };
}));
