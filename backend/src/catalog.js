const data = [
 ['29110-1-1','Visión general','2024','Explica los conceptos de VSE, los perfiles y la estructura de la familia ISO/IEC 29110.','Todos los interesados','Gratuito','https://www.iso.org/standard/85337.html','https://www.iso.org/obp/ui/en/#!iso:std:iso-iec:29110:-1-1:ed-1:v1:en','Fundamentos','Publicado'],
 ['29110-1-2','Vocabulario','2024','Define términos comunes empleados en la serie ISO/IEC 29110.','VSE, clientes, evaluadores y productores de normas','Muestra en ISO / documento completo según acceso','https://www.iso.org/standard/85338.html','https://www.iso.org/obp/ui/en/#!iso:std:iso-iec:29110:-1-2:ed-1:v1:en','Fundamentos','Publicado'],
 ['29110-2-1','Marco y taxonomía de perfiles','2015 + Amd 1:2022','Presenta el marco para definir perfiles del ciclo de vida.','Productores de normas','Muestra en ISO / documento completo según acceso','https://www.iso.org/standard/62712.html','https://www.iso.org/obp/ui/en/#!iso:std:iso-iec:29110:-2-1:ed-1:v1:en','Perfiles','Publicado'],
 ['29110-3-1','Guía de evaluación','2020','Describe orientación para evaluar procesos de una VSE.','Evaluadores y VSE','Muestra en ISO / pago según catálogo','https://www.iso.org/standard/71951.html','https://www.iso.org/obp/ui/en/#!iso:std:iso-iec:tr:29110:-3-1:ed-2:v1:en','Evaluación','Publicado como Informe Técnico'],
 ['29110-3-2','Esquema de certificación de conformidad','2018 + Amd 1:2025','Describe el esquema de certificación; la enmienda 2025 elimina la recertificación obligatoria cada tres años.','VSE y organismos certificadores','Muestra en ISO / documento completo según acceso','https://www.iso.org/standard/62732.html','https://www.iso.org/obp/ui/en/#!iso:std:iso-iec:29110:-3-2:ed-1:v1:en','Certificación','Publicado; enmienda 2025'],
 ['29110-4-1','Especificaciones de perfiles de software','2018','Especifica requisitos de perfiles genéricos de software.','Productores de normas y VSE','Muestra en ISO / pago según catálogo','https://www.iso.org/standard/67223.html','https://www.iso.org/obp/ui/en/#!iso:std:iso-iec:29110:-4-1:ed-2:v1:en','Perfiles','Publicado'],
 ['29110-5-1-1','Guía del Perfil de Entrada','2025 (reemplaza TR 2012)','Orienta la aplicación del Perfil de Entrada en proyectos pequeños.','Emprendimientos y VSE con proyectos simples','Muestra en ISO / documento completo según acceso','https://www.iso.org/standard/85420.html','https://www.iso.org/obp/ui/en/#!iso:std:iso-iec:29110:-5-1-1:ed-1:v1:en','Guías de software','Publicado'],
 ['29110-5-1-2','Guía del Perfil Básico','TR 2011 (guía docente); 2025 (edición vigente)','Orienta los procesos de Gestión del Proyecto e Implementación de Software.','VSE que desarrollan un proyecto a la vez','Muestra en ISO / documento completo según acceso','https://www.iso.org/standard/82669.html','https://www.iso.org/obp/ui/en/#!iso:std:iso-iec:29110:-5-1-2:ed-1:v1:en','Guías de software','Publicado'],
 ['29110-5-1-3','Guía del Perfil Intermedio','TR 2017; revisión en publicación','Orienta la gestión de varios proyectos en la organización.','VSE con múltiples proyectos','Documento de edición anterior; revisión en publicación','https://www.iso.org/standard/86298.html','https://www.iso.org/obp/ui/en/#!iso:std:iso-iec:tr:29110:-5-1-3:ed-1:v1:en','Guías de software','Revisión en publicación'],
 ['29110-5-1-4','Guía del Perfil Avanzado','TR 2018; revisión en publicación','Orienta el crecimiento y la sostenibilidad de negocio de una VSE.','VSE con mayor madurez','Documento de edición anterior; revisión en publicación','https://www.iso.org/standard/86299.html','https://www.iso.org/obp/ui/en/#!iso:std:iso-iec:tr:29110:-5-1-4:ed-1:v1:en','Guías de software','Revisión en publicación'],
 ['29110-5-3','Guía de prestación de servicios','TR 2018; revisión en curso','Orienta procesos para VSE que prestan servicios de TI.','VSE proveedoras de servicios de TI','Documento de edición anterior; revisión en curso','https://www.iso.org/standard/86302.html','https://www.iso.org/obp/ui/en/#!iso:std:iso-iec:tr:29110:-5-3:ed-1:v1:en','Servicios','Revisión en curso'],
 ['29110-5-4','Guía de desarrollo ágil','2025','Relaciona prácticas ágiles con la guía del Perfil Básico.','Equipos pequeños de desarrollo ágil','Muestra en ISO / documento completo según acceso','https://www.iso.org/standard/82668.html','https://www.iso.org/obp/ui/en/#!iso:std:iso-iec:29110:-5-4:ed-1:v1:en','Guías de software','Publicado'],
 ['29110-5-6-1','Guía de ingeniería de sistemas: Entrada','TR 2015; revisión en publicación','Orienta la ingeniería de sistemas para el Perfil de Entrada.','VSE que integran sistemas','Documento de edición anterior; revisión en publicación','https://www.iso.org/standard/86341.html','https://www.iso.org/obp/ui/en/#!iso:std:iso-iec:tr:29110:-5-6-1:ed-1:v1:en','Guías de sistemas','Revisión en publicación'],
 ['29110-5-6-2','Guía de ingeniería de sistemas: Básico','TR 2014; revisión en publicación','Orienta la ingeniería de sistemas para el Perfil Básico.','VSE que integran hardware y software','Documento de edición anterior; revisión en publicación','https://www.iso.org/standard/86342.html','https://www.iso.org/obp/ui/en/#!iso:std:iso-iec:tr:29110:-5-6-2:ed-1:v1:en','Guías de sistemas','Revisión en publicación']
];
const detail = {
 '29110-1-1': ['Presenta el alcance de la familia y el sentido de sus perfiles para equipos pequeños. Ayuda a escoger qué documento consultar antes de aplicar una guía concreta.','Conceptos de entidad muy pequeña, estructura de la serie y relación entre perfiles.','Todos los perfiles','29110-1-2; 29110-2-1'],
 '29110-1-2': ['Reúne la terminología usada en la serie para que clientes, equipos y evaluadores utilicen los mismos términos.','Definiciones y vocabulario de referencia para interpretar las demás partes.','Todos los perfiles','29110-1-1'],
 '29110-2-1': ['Explica cómo se estructura un perfil de ciclo de vida y cómo se relacionan los perfiles de una misma familia.','Marco para seleccionar y definir perfiles, con sus reglas y taxonomía.','Entrada; Básico; Intermedio; Avanzado','29110-4-1'],
 '29110-3-1': ['Orienta la preparación y ejecución de evaluaciones de procesos en entidades muy pequeñas. Su uso no equivale por sí solo a una certificación.','Alcance de evaluación, recopilación de evidencias y comunicación de resultados.','Perfiles evaluables','29110-3-2; 29110-4-1'],
 '29110-3-2': ['Describe el esquema de certificación de conformidad de los perfiles. Conviene distinguirlo de la autoevaluación académica de esta aplicación.','Condiciones y responsabilidades del esquema de certificación.','Perfiles certificables','29110-3-1; 29110-4-1'],
 '29110-4-1': ['Especifica los perfiles de software que sirven de referencia a las guías de implementación de la serie.','Definición de perfiles genéricos de software y sus elementos aplicables.','Entrada; Básico; Intermedio; Avanzado','29110-2-1; 29110-5-1-2'],
 '29110-5-1-1': ['Guía de aplicación del Perfil de Entrada para entidades que inician con proyectos de alcance acotado.','Orientación de gestión e implementación para el Perfil de Entrada.','Entrada','29110-4-1; 29110-5-1-2'],
 '29110-5-1-2': ['Guía de aplicación del Perfil Básico para un equipo que desarrolla un producto. Relaciona la gestión del proyecto con la implementación de software.','Procesos de Gestión del Proyecto e Implementación de Software, sus actividades, tareas y productos de trabajo.','Básico','29110-4-1; 29110-5-1-1'],
 '29110-5-1-3': ['Extiende la orientación de los perfiles genéricos hacia organizaciones que gestionan más de un proyecto.','Prácticas de coordinación y gestión para el Perfil Intermedio.','Intermedio','29110-4-1; 29110-5-1-2'],
 '29110-5-1-4': ['Orienta a entidades que buscan consolidar sus prácticas de gestión y crecimiento organizacional.','Prácticas del Perfil Avanzado y su relación con los perfiles previos.','Avanzado','29110-4-1; 29110-5-1-3'],
 '29110-5-3': ['Orienta a entidades muy pequeñas cuyo trabajo principal es la prestación de servicios de TI.','Procesos de prestación y gestión de servicios.','Servicios','29110-1-1; 29110-2-1'],
 '29110-5-4': ['Relaciona la guía del Perfil Básico con un enfoque de desarrollo ágil para equipos pequeños.','Aplicación de prácticas ágiles en la gestión y la implementación de software.','Básico; ágil','29110-5-1-2'],
 '29110-5-6-1': ['Traslada la orientación del Perfil de Entrada al ámbito de ingeniería de sistemas, donde pueden intervenir componentes distintos del software.','Actividades de ingeniería de sistemas para el Perfil de Entrada.','Sistemas; Entrada','29110-5-6-2'],
 '29110-5-6-2': ['Orienta la aplicación del Perfil Básico en proyectos de ingeniería de sistemas.','Gestión e implementación de sistemas integrados en el Perfil Básico.','Sistemas; Básico','29110-5-6-1']
};
export const standards = data.map(([id,title,edition,purpose,audience,access_type,official_url,document_url,category,current_status])=>({id,title,edition,purpose,audience,access_type,official_url,document_url,category,current_status,introduction:detail[id][0],main_content:detail[id][1],profiles:detail[id][2],related:detail[id][3],sources:id === '29110-5-1-2' ? `${official_url}; https://www.iso.org/standard/51153.html` : official_url}));
// Ítems académicos redactados en paráfrasis para orientar la autoevaluación.
// Las guías de procesos se verifican como prácticas; los documentos de marco
// y evaluación se verifican como comprensión, preparación y uso pertinente.
const questionsByStandard = {
 '29110-1-1': [
  ['La organización determinó si su tamaño y forma de trabajo corresponden a una entidad muy pequeña (VSE).','Descripción de la organización y tamaño','GP'],
  ['El equipo identificó qué perfiles de ciclo de vida podrían ajustarse a su contexto.','Justificación del perfil objetivo','GP, ET'],
  ['Se reconoció qué partes de la familia explican conceptos, requisitos, guías y evaluación.','Mapa o resumen de la familia ISO/IEC 29110','ET'],
  ['Las personas involucradas conocen el propósito de la serie y a quiénes está dirigida.','Registro de inducción o socialización','GP'],
  ['La selección de documentos aplicables tiene una justificación acorde al tipo de proyecto.','Matriz de aplicabilidad de documentos','GP, LT']
 ],
 '29110-1-2': [
  ['El equipo consulta términos de la familia con un significado común antes de usarlos.','Glosario del proyecto con fuentes','ET'],
  ['Los roles y conceptos técnicos se usan de manera consistente en documentos y reuniones.','Documentos revisados y actas','GP, ET'],
  ['Las siglas utilizadas en la evaluación están definidas para todas las personas participantes.','Lista de siglas y definiciones','GP'],
  ['Cuando un término genera dudas, el equipo registra la interpretación acordada y su fuente.','Registro de decisiones terminológicas','ET'],
  ['Las fichas y listas de verificación evitan asignar significados propios sin explicación.','Revisión del glosario y fichas','LT']
 ],
 '29110-2-1': [
  ['El perfil seleccionado corresponde al tamaño, complejidad y necesidades de la organización.','Análisis de contexto y perfil seleccionado','GP'],
  ['El equipo distingue el marco de perfiles de los requisitos detallados de cada perfil.','Resumen de relación entre partes','ET'],
  ['Se identificaron los procesos del ciclo de vida que abarca el perfil aplicable.','Mapa de procesos del perfil','LT'],
  ['La adaptación del perfil conserva la trazabilidad hacia los documentos de referencia.','Matriz de trazabilidad de perfil','LT'],
  ['Las exclusiones o adaptaciones están justificadas y aprobadas por los responsables.','Registro de adaptaciones aprobadas','GP, LT']
 ],
 '29110-3-1': [
  ['Antes de evaluar, se definieron alcance, organización, perfil y procesos que se revisarán.','Plan y alcance de evaluación','EV, GP'],
  ['El evaluador reunió evidencias verificables vinculadas con las prácticas examinadas.','Matriz de evidencias por práctica','EV'],
  ['Las entrevistas, documentos y registros se contrastan para sustentar los hallazgos.','Notas de entrevista y contraste','EV'],
  ['Los resultados se expresan como hallazgos trazables y se revisan con las personas responsables.','Informe de hallazgos revisado','EV, GP'],
  ['La organización registra acciones para atender brechas y conservar los resultados.','Plan de mejora y archivo de evaluación','GP']
 ],
 '29110-3-2': [
  ['La organización distingue una autoevaluación interna de una certificación formal.','Comunicación del alcance y limitaciones','GP'],
  ['Se identificó el perfil y los requisitos que se presentarían para una evaluación de conformidad.','Perfil objetivo y matriz de requisitos','GP, EV'],
  ['La documentación necesaria para demostrar aplicación está organizada y disponible.','Carpeta de evidencias controlada','ET'],
  ['Si se busca certificación, se verifica que el organismo elegido tenga acreditación pertinente.','Registro de verificación del organismo','GP'],
  ['El equipo revisa vigencia, alcance y cambios del esquema antes de planificar la certificación.','Revisión de requisitos del esquema','GP, EV']
 ],
 '29110-4-1': [
  ['Se identificaron los elementos del perfil de software que aplican al proyecto.','Matriz de aplicabilidad del perfil','GP, LT'],
  ['Los requisitos aplicables se tradujeron a prácticas y productos de trabajo verificables.','Matriz requisito-práctica-evidencia','LT'],
  ['Los productos esperados tienen responsable, criterio de revisión y ubicación definida.','Plan de productos de trabajo','GP, ET'],
  ['El equipo verifica consistencia entre requisitos, procesos y evidencias del perfil.','Registro de revisión de trazabilidad','LT'],
  ['Las decisiones de adaptación del perfil se documentan y comunican al equipo.','Registro de adaptación y aprobación','GP']
 ],
 '29110-5-1-1': [
  ['Se evaluó si el alcance reducido del Perfil de Entrada corresponde al proyecto.','Justificación del perfil de entrada','GP'],
  ['El cliente y el equipo acordaron el objetivo, alcance y entregables del proyecto.','Enunciado del trabajo aprobado','GP, CL'],
  ['Los requisitos esenciales y los criterios de aceptación están registrados.','Lista de requisitos y aceptación','AN, CL'],
  ['Las tareas principales, responsables y fechas están planificadas y comunicadas.','Plan de trabajo simplificado','GP'],
  ['El resultado fue revisado con el cliente y existe constancia de aceptación o pendientes.','Acta de revisión y aceptación','GP, CL']
 ],
 '29110-5-1-3': [
  ['La organización coordina prioridades y capacidad entre sus proyectos activos.','Plan de cartera y capacidad','GP'],
  ['Cada proyecto tiene responsable, alcance, calendario y estado definidos.','Planes y tablero de proyectos','GP'],
  ['Las dependencias y conflictos de recursos entre proyectos se registran y resuelven.','Registro de dependencias y decisiones','GP, LT'],
  ['La dirección revisa periódicamente avance, riesgos y cambios de los proyectos.','Actas de seguimiento de cartera','GP'],
  ['Las lecciones y resultados de proyectos se comparten para mejorar el proceso organizacional.','Registro de lecciones aprendidas','GP, ET']
 ],
 '29110-5-1-4': [
  ['La estrategia de crecimiento de la organización considera sus capacidades y mercado objetivo.','Plan estratégico o de negocio','GP'],
  ['Los procesos de gestión e ingeniería se mantienen y mejoran de forma sistemática.','Indicadores y plan de mejora de procesos','GP, LT'],
  ['Se revisan resultados de proyectos para controlar calidad, costos y satisfacción del cliente.','Revisiones de desempeño y satisfacción','GP'],
  ['La continuidad del negocio considera riesgos, conocimiento y disponibilidad de recursos.','Plan de continuidad y riesgos','GP'],
  ['Las decisiones de expansión se sustentan en resultados medibles y responsabilidades claras.','Actas de dirección e indicadores','GP']
 ],
 '29110-5-3': [
  ['El servicio tiene alcance, niveles de servicio y responsabilidades acordados con el cliente.','Acuerdo de servicio y catálogo','GP, CL'],
  ['Las solicitudes e incidentes se registran, priorizan, atienden y cierran con trazabilidad.','Sistema o registro de tickets','ET'],
  ['La organización controla cambios y versiones que afectan el servicio en operación.','Registro de cambios y configuración','LT'],
  ['Se monitorean disponibilidad, calidad y cumplimiento de los niveles acordados.','Informes de operación e indicadores','GP, ET'],
  ['Las interrupciones y problemas recurrentes generan acciones correctivas y comunicación al cliente.','Informes de incidentes y acciones','ET, CL']
 ],
 '29110-5-4': [
  ['El equipo mantiene una lista priorizada de necesidades y acuerda su alcance con el cliente.','Product backlog priorizado','GP, CL'],
  ['El trabajo se planifica en iteraciones con objetivos y capacidad del equipo definidos.','Plan y objetivo de iteración','GP, ET'],
  ['El equipo revisa periódicamente el avance y adapta el plan según resultados y cambios.','Tablero, revisión y registro de cambios','ET, CL'],
  ['Cada incremento se verifica con criterios de aceptación y evidencia de pruebas.','Incremento y resultados de pruebas','PR, CL'],
  ['Las retrospectivas generan acciones de mejora con responsables y seguimiento.','Actas de retrospectiva y acciones','ET']
 ],
 '29110-5-6-1': [
  ['El equipo identificó límites del sistema, usuarios, entorno y elementos externos.','Contexto y límites del sistema','AN, LT'],
  ['Las necesidades de interesados se recopilaron y acordaron antes de definir la solución.','Registro de necesidades y acuerdos','AN, CL'],
  ['Los requisitos de sistema consideran la interacción entre componentes de hardware y software.','Especificación de requisitos del sistema','AN, LT'],
  ['Se analizaron interfaces, restricciones y riesgos principales de la solución integrada.','Diseño de interfaces y registro de riesgos','LT'],
  ['La solución propuesta se revisó con interesados y sus acuerdos quedaron registrados.','Acta de revisión y decisiones','GP, CL']
 ],
 '29110-5-6-2': [
  ['La arquitectura del sistema identifica componentes de hardware, software e interfaces.','Arquitectura del sistema','LT'],
  ['Los requisitos se asignaron a componentes y se mantiene su trazabilidad.','Matriz de asignación y trazabilidad','AN, LT'],
  ['La integración de componentes se planificó con secuencia, criterios y responsables.','Plan de integración','LT, ET'],
  ['Se verificó el sistema integrado frente a requisitos y se registraron resultados.','Casos e informe de verificación','PR, ET'],
  ['La instalación y aceptación consideran el entorno operativo y las necesidades del cliente.','Procedimiento de instalación y aceptación','LT, CL']
 ]
};
export const checklist = standards.filter(s=>s.id!=='29110-5-1-2').flatMap(s=>questionsByStandard[s.id].map(([question,evidence,role],i)=>({id:`${s.id}-q${i+1}`,standard_id:s.id,code:`${s.id}.${i+1}`,question,evidence,role,sort_order:i+1})));
const basic=[
 ['GP.1','Se revisó el Enunciado del trabajo y se definieron con el cliente las instrucciones de entrega.','Enunciado del trabajo revisado; Plan del proyecto','GP, LT, CL'],
 ['GP.1','Existe un Plan del proyecto con tareas, estimaciones, calendario, recursos, riesgos y estrategia de control de versiones.','Plan del proyecto aprobado','GP'],
 ['GP.2','Se registran reportes de avance y actas de reunión con el cliente y el equipo.','Reportes de avance; actas','GP, ET'],
 ['GP.2','El repositorio del proyecto tiene respaldo periódico.','Registro de respaldo del repositorio','GP, LT'],
 ['GP.3','Se compara el avance real con el plan y se definen acciones correctivas.','Seguimiento y acciones correctivas','GP'],
 ['GP.3','Las solicitudes de cambio se evalúan y se registra su estado.','Registro de solicitudes de cambio','GP, CL'],
 ['GP.4','El cliente firma el acta de aceptación al cierre del proyecto.','Acta de aceptación','GP, CL'],
 ['IS.1','El equipo revisó el Plan del proyecto al iniciar la implementación.','Acta de reunión','LT, ET'],
 ['IS.2','La Especificación de requisitos está verificada y validada por el cliente.','Especificación validada; resultado de validación','AN, CL'],
 ['IS.3','Existe un diseño de arquitectura y diseño detallado trazable a los requisitos.','Diseño de software; matriz de trazabilidad','DIS, LT'],
 ['IS.4','Los componentes se construyeron con pruebas unitarias.','Componentes; resultados de pruebas unitarias','PR'],
 ['IS.5','Se ejecutaron pruebas de integración y se documentaron sus resultados.','Casos, procedimientos e informe de pruebas','PR, ET'],
 ['IS.6','Se entregó la configuración de software con guía de usuario y documento de mantenimiento.','Configuración de software; manuales','LT, GP']
].map(([code,question,evidence,role],i)=>({id:`29110-5-1-2-b${i+1}`,standard_id:'29110-5-1-2',code,question,evidence,role,sort_order:i+1}));
export const allChecklist = [...checklist.filter(x=>x.standard_id!=='29110-5-1-2'),...basic];
