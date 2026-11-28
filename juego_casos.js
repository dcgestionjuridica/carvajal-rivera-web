/* Casos originales del juego «El Expediente». Se pueden cambiar desde Administración > Juego El Expediente.
   Marcas: *negrita*, {texto en rojo}, [evidencia], [evidencia|Nombre de la evidencia clave]. */
window.CR_CASOS_BASE = [
 {
  "titulo": "El sueldo de Rosa",
  "lugar": "SANTA MARTA",
  "area": "EMBARGOS",
  "dificultad": 2,
  "historia": "Rosa trabaja como auxiliar contable y gana *$2.300.000* al mes. Hace un año dejó de pagar una tarjeta de crédito porque su mamá se enfermó.\n\nEste mes, al revisar su desprendible, casi se desmaya: el banco le está embargando *la mitad del sueldo*. Con lo que le queda no le alcanza ni para el arriendo.",
  "pregunta": "¿Cuánto le pueden embargar realmente a Rosa cada mes?",
  "opcion_a": "La mitad, $1.150.000. Si la deuda es con un banco, la ley lo permite.",
  "opcion_b": "Solo la quinta parte de lo que gana por encima del salario mínimo: unos $109.819.",
  "opcion_c": "Nada. El salario nunca se puede embargar.",
  "correcta": "B",
  "pistas": [
   {
    "titulo": "Desprendible de pago",
    "descripcion": "Lo que la empresa le pagó a Rosa este mes.",
    "tipo": "tabla",
    "texto": "Salario básico | [$ 2.300.000|Gana $2.300.000]\nSalud y pensión | − $ 184.000\n{Embargo Banco XYZ} | {− $ 1.150.000}\n*Neto a pagar* | *$ 966.000*"
   },
   {
    "titulo": "Oficio del juzgado",
    "descripcion": "La orden que recibió la empresa.",
    "tipo": "documento",
    "texto": "«…sírvase descontar del salario de la demandada [en los límites que establece la ley|Límites de la ley] y consignar a órdenes de este despacho…»",
    "extra": "JUZGADO CIVIL MUNICIPAL · [SANTA MARTA]"
   },
   {
    "titulo": "Tipo de deuda",
    "descripcion": "Con quién tiene la deuda Rosa.",
    "tipo": "documento",
    "texto": "Proceso ejecutivo de [Banco XYZ S.A.] por una [tarjeta de crédito|Deuda de tarjeta]. No es cuota de alimentos ni deuda con cooperativa.",
    "extra": ""
   },
   {
    "titulo": "Mensaje de Rosa",
    "descripcion": "Lo que Rosa le escribió al despacho.",
    "tipo": "mensaje",
    "texto": "Doctor, ¿eso es legal? Me quitaron la mitad y yo gano un poquito más del mínimo. 😥",
    "extra": "[8:14 a. m.]"
   }
  ],
  "acierto": "¡Bien resuelto! Rosa tenía razón en preocuparse.",
  "explicacion": "Cuando la deuda es con un banco, solo se puede embargar *la quinta parte de lo que se gana por encima del salario mínimo*.",
  "calculo": "Salario de Rosa | 2300000\n− Salario mínimo 2026 | 1750905\n= Excedente | 549095\n÷ 5 = Lo máximo | 109819",
  "nota": "El descuento de la mitad está mal hecho: Rosa puede pedir que lo corrijan y le devuelvan lo que le quitaron de más.",
  "ley": "Artículos 154 y 155 del Código Sustantivo del Trabajo. La mitad del sueldo solo se puede embargar por cuotas de alimentos o deudas con cooperativas (art. 156).",
  "whatsapp": "Hola, jugué El Expediente en su página. Me están embargando el sueldo y quiero saber si está bien hecho."
 },
 {
  "titulo": "El comparendo de 2021",
  "lugar": "SANTA MARTA",
  "area": "TRÁNSITO",
  "dificultad": 2,
  "historia": "Carlos fue a renovar su licencia de conducción y no lo dejaron: en el sistema le aparece un comparendo por exceso de velocidad del *15 de marzo de 2021* que, con intereses, ya pasa de *$1.900.000*.\n\nÉl dice que nunca le llegó nada y que se enteró apenas hoy. En el tránsito le dicen que pague o no hay licencia.",
  "pregunta": "¿Qué puede hacer Carlos?",
  "opcion_a": "Pagar ya: las multas de tránsito nunca se vencen y los intereses siguen corriendo.",
  "opcion_b": "Pedir que declaren la prescripción: pasaron más de tres años y nunca le notificaron el cobro.",
  "opcion_c": "Pagar solo la mitad, que es el descuento que dan siempre por pronto pago.",
  "correcta": "B",
  "pistas": [
   {
    "titulo": "Consulta en el SIMIT",
    "descripcion": "Lo que dice el sistema de multas.",
    "tipo": "tabla",
    "texto": "Fecha | [15/03/2021|Comparendo de 2021]\nInfracción | Exceso de velocidad\nEstado | Pendiente de pago\nCon intereses | $ 1.912.400"
   },
   {
    "titulo": "Expediente de cobro",
    "descripcion": "Lo que hizo el tránsito para cobrarle.",
    "tipo": "documento",
    "texto": "Resolución de sanción expedida en 2021. [No registra mandamiento de pago notificado|Sin mandamiento de pago] al infractor.",
    "extra": "SECRETARÍA DE TRÁNSITO · [SANTA MARTA]"
   },
   {
    "titulo": "La cámara",
    "descripcion": "Dónde y cómo se tomó la foto.",
    "tipo": "documento",
    "texto": "Fotomulta tomada en la [Troncal del Caribe], a [78 km/h] en una zona de 60 km/h.",
    "extra": ""
   },
   {
    "titulo": "Mensaje de Carlos",
    "descripcion": "Lo que Carlos le escribió al despacho.",
    "tipo": "mensaje",
    "texto": "Doctor, yo me cambié de casa en 2020 y [nunca me llegó ninguna carta|Nunca le notificaron]. ¿Me toca pagar eso?",
    "extra": "6:40 p. m."
   }
  ],
  "acierto": "¡Bien resuelto! La multa de Carlos ya prescribió.",
  "explicacion": "El tránsito tiene *tres años* desde el día de la infracción para cobrar la multa. Ese plazo solo se interrumpe si le notifica al conductor el mandamiento de pago. Si no lo hizo, la multa prescribe y la autoridad debe declararlo.",
  "calculo": "Fecha del comparendo | 15/03/2021\n+ Plazo para cobrar | 3 años\n= Venció el | 15/03/2024\nMandamiento notificado | Ninguno\nResultado | Prescrita",
  "nota": "Carlos puede radicar un derecho de petición pidiendo que declaren la prescripción y lo saquen del SIMIT. Con eso puede renovar su licencia.",
  "ley": "Artículo 159 de la Ley 769 de 2002 (Código Nacional de Tránsito), modificado por el artículo 26 de la Ley 1383 de 2010.",
  "whatsapp": "Hola, jugué El Expediente en su página. Tengo un comparendo viejo y quiero saber si ya prescribió."
 },
 {
  "titulo": "Despedido en incapacidad",
  "lugar": "SANTA MARTA",
  "area": "LABORAL",
  "dificultad": 3,
  "historia": "Jorge es operario de bodega y gana *$1.900.000*. Se lesionó la espalda cargando cajas y, después de una cirugía, el médico le dio *30 días de incapacidad*.\n\nA los diez días le llegó una carta: la empresa terminó su contrato «sin justa causa» y le consignó una indemnización. Jorge está en la casa, sin trabajo y sin poder moverse bien.",
  "pregunta": "¿Ese despido es válido?",
  "opcion_a": "Sí. Si le pagan la indemnización, la empresa puede despedirlo cuando quiera.",
  "opcion_b": "No. Estando incapacitado, la empresa necesitaba permiso del inspector del trabajo; Jorge puede pedir que lo reintegren.",
  "opcion_c": "Sí, pero Jorge puede reclamar cuando termine la incapacidad.",
  "correcta": "B",
  "pistas": [
   {
    "titulo": "Carta de despido",
    "descripcion": "Lo que le escribió la empresa.",
    "tipo": "documento",
    "texto": "«…damos por terminado su contrato de trabajo [sin justa causa] y le reconocemos la indemnización de ley…»",
    "extra": "RECURSOS HUMANOS · [BODEGAS DEL NORTE S.A.S.]"
   },
   {
    "titulo": "Incapacidad médica",
    "descripcion": "El certificado de su EPS.",
    "tipo": "tabla",
    "texto": "Diagnóstico | Hernia discal lumbar\nIncapacidad | [30 días|Incapacitado al despedirlo]\nDesde | 02/10/2026\nCarta de despido | 12/10/2026"
   },
   {
    "titulo": "Consulta al Ministerio",
    "descripcion": "Si la empresa pidió permiso.",
    "tipo": "documento",
    "texto": "Revisados los registros, [no existe solicitud de autorización|Sin permiso del Ministerio] para despedir a este trabajador.",
    "extra": "INSPECCIÓN DEL TRABAJO · [SANTA MARTA]"
   },
   {
    "titulo": "Mensaje de Jorge",
    "descripcion": "Lo que Jorge le escribió al despacho.",
    "tipo": "mensaje",
    "texto": "Doctora, la empresa [sabía de mi cirugía|La empresa sabía], yo mismo llevé la incapacidad. ¿Puedo hacer algo?",
    "extra": "[9:02 p. m.]"
   }
  ],
  "acierto": "¡Bien resuelto! Ese despido no tiene efecto.",
  "explicacion": "Quien está incapacitado por su salud tiene *estabilidad laboral reforzada*: no lo pueden despedir por esa razón sin permiso del inspector del trabajo. Si lo hacen, el despido no produce efectos y la empresa debe reintegrarlo, pagarle los salarios que dejó de recibir y una indemnización de 180 días de salario.",
  "calculo": "Salario mensual | 1900000\n× 180 días | 6 meses\n= Indemnización | 11400000",
  "nota": "Además de esa suma, Jorge puede pedir por tutela que lo vuelvan a vincular y le paguen los salarios desde el despido.",
  "ley": "Artículo 26 de la Ley 361 de 1997 y sentencia SU-087 de 2022 de la Corte Constitucional.",
  "whatsapp": "Hola, jugué El Expediente en su página. Me despidieron estando incapacitado y quiero saber qué puedo hacer."
 },
 {
  "titulo": "El arriendo sin contrato",
  "lugar": "SANTA MARTA",
  "area": "ARRENDAMIENTO",
  "dificultad": 1,
  "historia": "Marta vive en un apartamento arrendado desde hace tres años. Nunca firmaron nada: el dueño le dijo que «la palabra vale» y ella le paga *$1.200.000* cada mes.\n\nAnoche el dueño le escribió que necesita el apartamento y que tiene *8 días* para irse. Si no, le cambia la chapa.",
  "pregunta": "¿La pueden sacar en 8 días?",
  "opcion_a": "Sí. Sin contrato escrito, Marta no tiene ningún derecho.",
  "opcion_b": "No. El contrato de palabra vale: el dueño debe avisarle con tiempo y, si ella no se va, acudir a un juez. No puede cambiar la chapa.",
  "opcion_c": "No, y además Marta puede dejar de pagar porque no hay contrato.",
  "correcta": "B",
  "pistas": [
   {
    "titulo": "Mensaje del dueño",
    "descripcion": "Lo que le escribió anoche.",
    "tipo": "mensaje",
    "texto": "Doña Marta, necesito el apto. Tiene 8 días para desocupar o [le cambio la chapa|Amenaza con la chapa].",
    "extra": "[10:47 p. m.]"
   },
   {
    "titulo": "Pagos de Marta",
    "descripcion": "Los últimos meses de arriendo.",
    "tipo": "tabla",
    "texto": "Agosto 2026 | $ 1.200.000 ✓\nSeptiembre 2026 | $ 1.200.000 ✓\nOctubre 2026 | $ 1.200.000 ✓\nMedio de pago | [Nequi, todo al día|Pagos al día]"
   },
   {
    "titulo": "El apartamento",
    "descripcion": "Cómo es y quién vive ahí.",
    "tipo": "documento",
    "texto": "Apartamento de [dos habitaciones] en el barrio [Bavaria]. Marta vive allí con sus dos hijos.",
    "extra": ""
   },
   {
    "titulo": "Lo que dice la ley",
    "descripcion": "Un artículo que le mandó una amiga.",
    "tipo": "documento",
    "texto": "«El contrato de arrendamiento de vivienda urbana puede ser [verbal o escrito|El contrato verbal vale]…»",
    "extra": "LEY 820 DE 2003 · ART. 3"
   }
  ],
  "acierto": "¡Bien resuelto! Marta no tiene que irse en 8 días.",
  "explicacion": "El arriendo de palabra es un contrato tan válido como uno firmado. El dueño puede pedir el apartamento, pero tiene que seguir las reglas: avisarle con anticipación y, si Marta no lo entrega, iniciar un proceso de restitución ante un juez. Cambiar la chapa o cortar los servicios para sacarla no está permitido.",
  "calculo": "Contrato | De palabra, válido\nPagos | Al día\nPlazo que dio el dueño | 8 días\n¿Puede cambiar la chapa? | No",
  "nota": "Lo mejor es que Marta guarde los comprobantes de Nequi y los mensajes: con eso prueba el contrato y la amenaza.",
  "ley": "Ley 820 de 2003, artículos 3 y 22, y artículo 384 del Código General del Proceso (restitución del inmueble).",
  "whatsapp": "Hola, jugué El Expediente en su página. Tengo un problema con el arriendo y quiero saber mis derechos."
 },
 {
  "titulo": "Deudas que no dejan dormir",
  "lugar": "SANTA MARTA",
  "area": "INSOLVENCIA",
  "dificultad": 3,
  "historia": "Luis es ingeniero y gana *$7.200.000*. Entre préstamos y tarjetas debe *$140.000.000*, y las cuotas ya suman más de lo que gana.\n\nNo contesta el teléfono por miedo a los cobradores y le dijeron que pronto lo van a demandar. Un amigo le habló de la «ley de insolvencia», pero Luis cree que eso es solo para empresas.",
  "pregunta": "¿Puede Luis acogerse a la insolvencia?",
  "opcion_a": "No. La insolvencia es solo para empresas y comerciantes.",
  "opcion_b": "Sí. Es persona natural no comerciante y cumple los requisitos: puede negociar con todos sus acreedores a la vez.",
  "opcion_c": "Solo cuando ya lo hayan demandado y embargado.",
  "correcta": "B",
  "pistas": [
   {
    "titulo": "Relación de deudas",
    "descripcion": "Lo que debe y cómo va cada deuda.",
    "tipo": "tabla",
    "texto": "Tarjeta Banco A | $ 32.000.000 | [mora 120 días|Deudas con +90 días]\nCrédito Banco B | $ 22.000.000 | mora 95 días\nCrédito del carro | $ 86.000.000 | [al día]"
   },
   {
    "titulo": "Certificado laboral",
    "descripcion": "En qué trabaja Luis.",
    "tipo": "documento",
    "texto": "Luis trabaja como [ingeniero asalariado|No es comerciante] desde 2015. No tiene empresa ni registro mercantil.",
    "extra": "CONSTRUCTORA [DEL MAR] · SANTA MARTA"
   },
   {
    "titulo": "Quiénes le cobran",
    "descripcion": "Los acreedores de Luis.",
    "tipo": "documento",
    "texto": "Le cobran [dos bancos distintos|Dos acreedores] y la financiera del carro. Ninguno lo ha demandado todavía.",
    "extra": ""
   },
   {
    "titulo": "Mensaje de Luis",
    "descripcion": "Lo que Luis le escribió al despacho.",
    "tipo": "mensaje",
    "texto": "Doctor, no duermo pensando en esto. ¿Hay alguna salida [sin perder el carro]?",
    "extra": "11:58 p. m."
   }
  ],
  "acierto": "¡Bien resuelto! Luis sí puede acogerse a la insolvencia.",
  "explicacion": "La insolvencia de persona natural no comerciante existe para gente como Luis. Se puede pedir cuando hay *dos o más deudas con más de 90 días de mora* con dos o más acreedores, y esas deudas suman al menos el *30 %* de todo lo que se debe. Mientras se negocia, los cobros y los procesos se suspenden.",
  "calculo": "Deuda total | 140000000\nEn mora de más de 90 días | 54000000\nPorcentaje en mora | 39 %\nMínimo exigido: 30 % | Cumple",
  "nota": "Con un acuerdo, Luis paga lo que realmente puede, en cuotas que le permitan vivir tranquilo.",
  "ley": "Código General del Proceso, artículos 531 y siguientes, con los cambios de la Ley 2445 de 2025.",
  "whatsapp": "Hola, jugué El Expediente en su página. Tengo muchas deudas y quiero saber si aplico a insolvencia."
 },
 {
  "titulo": "La cuota que no llega",
  "lugar": "SANTA MARTA",
  "area": "FAMILIA",
  "dificultad": 1,
  "historia": "Paola tiene un hijo de 7 años. El papá del niño trabaja en una empresa de vigilancia, gana *$3.000.000* y se comprometió en la comisaría a dar *$600.000* de cuota al mes.\n\nHace cinco meses no da un peso. Le dice a Paola que «lo embarguen si pueden», porque cree que solo le pueden quitar una parte pequeña del sueldo.",
  "pregunta": "¿Hasta cuánto le pueden embargar del sueldo al papá por alimentos?",
  "opcion_a": "Solo la quinta parte de lo que gane por encima del mínimo, como cualquier deuda.",
  "opcion_b": "Hasta la mitad del salario, porque es una deuda de alimentos de un hijo.",
  "opcion_c": "Nada, porque el salario es inembargable.",
  "correcta": "B",
  "pistas": [
   {
    "titulo": "Acta de la comisaría",
    "descripcion": "El acuerdo de cuota que firmó el papá.",
    "tipo": "documento",
    "texto": "El señor se obliga a dar una cuota de [alimentos para su hijo menor|Deuda de alimentos] por $600.000 mensuales.",
    "extra": "COMISARÍA DE FAMILIA · [SANTA MARTA]"
   },
   {
    "titulo": "Certificado laboral",
    "descripcion": "Lo que gana el papá.",
    "tipo": "tabla",
    "texto": "Cargo | Guarda de seguridad\nSalario | [$ 3.000.000|Gana $3.000.000]\nContrato | [Término indefinido]"
   },
   {
    "titulo": "Cuotas atrasadas",
    "descripcion": "Lo que debe hasta hoy.",
    "tipo": "tabla",
    "texto": "Meses sin pagar | [5 meses|Cinco cuotas debidas]\nValor por mes | $ 600.000\n*Total* | *$ 3.000.000*"
   },
   {
    "titulo": "Mensaje del papá",
    "descripcion": "Lo que le escribió a Paola.",
    "tipo": "mensaje",
    "texto": "Que me embarguen si pueden, eso es poquito lo que le quitan a uno.",
    "extra": "[7:20 p. m.]"
   }
  ],
  "acierto": "¡Bien resuelto! Por alimentos se puede embargar mucho más.",
  "explicacion": "Las deudas de alimentos de los hijos tienen una regla especial: se puede embargar *hasta el 50 % del salario* y de las prestaciones del deudor. Además, dejar de pagar la cuota sin justa causa puede ser delito de inasistencia alimentaria.",
  "calculo": "Salario del papá | 3000000\n× 50 % | Máximo legal\n= Embargo posible | 1500000",
  "nota": "Con el acta de la comisaría, Paola puede iniciar un proceso ejecutivo de alimentos y pedir el embargo desde el comienzo.",
  "ley": "Artículo 130 de la Ley 1098 de 2006 (Código de la Infancia y la Adolescencia), artículo 156 del Código Sustantivo del Trabajo y artículo 233 del Código Penal.",
  "whatsapp": "Hola, jugué El Expediente en su página. El papá de mi hijo no paga la cuota y quiero saber qué hacer."
 },
 {
  "titulo": "Cuarenta y seis horas",
  "lugar": "SANTA MARTA",
  "area": "LABORAL",
  "dificultad": 2,
  "historia": "Andrés trabaja en un almacén de cadena de lunes a sábado. En noviembre de 2026 su horario suma *46 horas a la semana*, todas de día.\n\nCuando preguntó por las horas extra, el jefe le dijo que «la jornada legal es de 48 horas» y que no le debe nada.",
  "pregunta": "¿Tiene razón el jefe?",
  "opcion_a": "Sí. La jornada máxima en Colombia sigue siendo de 48 horas semanales.",
  "opcion_b": "No. Desde julio de 2026 la jornada máxima es de 42 horas: le deben 4 horas extra cada semana.",
  "opcion_c": "No, pero solo le deben lo que trabaje los domingos.",
  "correcta": "B",
  "pistas": [
   {
    "titulo": "Horario del almacén",
    "descripcion": "Los turnos de Andrés.",
    "tipo": "tabla",
    "texto": "Lunes a viernes | 8 h diarias\nSábado | 6 h\n*Total semanal* | [*46 horas*|Trabaja 46 horas]"
   },
   {
    "titulo": "Fecha",
    "descripcion": "Cuándo pasa esto.",
    "tipo": "documento",
    "texto": "Los turnos son de [noviembre de 2026|Es noviembre de 2026]. La empresa no ha pactado ninguna jornada especial.",
    "extra": ""
   },
   {
    "titulo": "La ley que cambió",
    "descripcion": "Lo que decidió el Congreso.",
    "tipo": "documento",
    "texto": "«…la jornada se reducirá de manera gradual… hasta llegar a [cuarenta y dos (42) horas a la semana|Jornada legal de 42 h]…»",
    "extra": "LEY 2101 DE 2021"
   },
   {
    "titulo": "Mensaje de Andrés",
    "descripcion": "Lo que le escribió al despacho.",
    "tipo": "mensaje",
    "texto": "Doctor, yo salgo [a las 6 de la tarde] y el sábado a las 2. ¿Me están quitando horas?",
    "extra": "8:30 p. m."
   }
  ],
  "acierto": "¡Bien resuelto! A Andrés le deben horas extra.",
  "explicacion": "La Ley 2101 de 2021 bajó la jornada poco a poco. Desde el *15 de julio de 2026* la jornada máxima es de *42 horas semanales*. Lo que pase de ahí es trabajo suplementario y se paga con un recargo del 25 % si es de día.",
  "calculo": "Horas trabajadas | 46 h\n− Jornada máxima 2026 | 42 h\n= Extra por semana | 4 h\nRecargo diurno | +25 %",
  "nota": "Andrés puede reclamar por escrito a la empresa o acudir al inspector del trabajo. Las horas extra se pueden cobrar hasta tres años hacia atrás.",
  "ley": "Ley 2101 de 2021 y artículos 161, 168 y 488 del Código Sustantivo del Trabajo.",
  "whatsapp": "Hola, jugué El Expediente en su página. Trabajo más horas de las legales y quiero saber cuánto me deben."
 },
 {
  "titulo": "La respuesta que nunca llegó",
  "lugar": "SANTA MARTA",
  "area": "ADMINISTRATIVO",
  "dificultad": 1,
  "historia": "Doña Betty necesita una copia de los planos de su casa que guarda la Alcaldía. Radicó un derecho de petición pidiendo esa copia.\n\nYa pasaron *12 días hábiles* y nadie le contesta. En la ventanilla le dicen que «eso se demora meses».",
  "pregunta": "¿Está la Alcaldía dentro del plazo para responder?",
  "opcion_a": "Sí. Las entidades tienen hasta tres meses para responder.",
  "opcion_b": "Sí. El plazo general es de 15 días hábiles y todavía no se ha cumplido.",
  "opcion_c": "No. Para pedir copias de documentos el plazo es de 10 días hábiles y ya se venció.",
  "correcta": "C",
  "pistas": [
   {
    "titulo": "Radicado",
    "descripcion": "El sello de recibido.",
    "tipo": "documento",
    "texto": "Petición recibida el [28/10/2026]. Asunto: [solicitud de copia de planos|Pide copia de documentos].",
    "extra": "ALCALDÍA DISTRITAL · VENTANILLA ÚNICA"
   },
   {
    "titulo": "Calendario",
    "descripcion": "Días contados desde el radicado.",
    "tipo": "tabla",
    "texto": "Días hábiles pasados | [12 días|Van 12 días hábiles]\nRespuesta recibida | Ninguna"
   },
   {
    "titulo": "La norma",
    "descripcion": "Lo que dice la ley de peticiones.",
    "tipo": "documento",
    "texto": "«…las peticiones de documentos y de información deberán resolverse [dentro de los diez (10) días|Plazo de 10 días] siguientes a su recepción…»",
    "extra": "LEY 1755 DE 2015 · ART. 14"
   },
   {
    "titulo": "Mensaje de Betty",
    "descripcion": "Lo que le escribió al despacho.",
    "tipo": "mensaje",
    "texto": "Doctora, yo fui [tres veces] a preguntar. ¿Me toca seguir esperando?",
    "extra": "11:15 a. m."
   }
  ],
  "acierto": "¡Bien resuelto! La Alcaldía ya está fuera del plazo.",
  "explicacion": "El plazo general para responder un derecho de petición es de *15 días hábiles*, pero cuando se piden *documentos o información* es de *10 días hábiles*. Si la entidad no responde a tiempo, vulnera el derecho fundamental de petición.",
  "calculo": "Plazo para documentos | 10 días hábiles\nDías que van | 12 días hábiles\nResultado | Plazo vencido",
  "nota": "Betty puede presentar una acción de tutela para que el juez le ordene a la Alcaldía responder.",
  "ley": "Artículo 23 de la Constitución Política y artículo 14 de la Ley 1437 de 2011, sustituido por la Ley 1755 de 2015.",
  "whatsapp": "Hola, jugué El Expediente en su página. Una entidad no me responde un derecho de petición."
 },
 {
  "titulo": "Me arrepentí del celular",
  "lugar": "SANTA MARTA",
  "area": "CONTRACTUAL",
  "dificultad": 1,
  "historia": "Valentina compró un celular de *$1.800.000* en una tienda por internet. Le llegó en perfecto estado, pero a los *tres días hábiles* se dio cuenta de que no era lo que necesitaba.\n\nEscribió para devolverlo y le contestaron: «No hacemos devoluciones, solo cambios por otro producto».",
  "pregunta": "¿Puede Valentina devolver el celular y recuperar su dinero?",
  "opcion_a": "Sí. En compras por internet tiene 5 días hábiles para retractarse y le deben devolver todo el dinero.",
  "opcion_b": "No. Si el producto no tiene defectos, la tienda decide si lo recibe.",
  "opcion_c": "Solo si la tienda acepta, y le pueden descontar el 30 % por cambiar de opinión.",
  "correcta": "A",
  "pistas": [
   {
    "titulo": "Factura",
    "descripcion": "Cómo y cuándo compró.",
    "tipo": "tabla",
    "texto": "Producto | Celular gama media\nValor | $ 1.800.000\nCanal | [Tienda virtual|Compra por internet]\nEntrega | 03/11/2026"
   },
   {
    "titulo": "Días pasados",
    "descripcion": "Desde que recibió el celular.",
    "tipo": "documento",
    "texto": "Valentina escribió [3 días hábiles|Dentro de 5 días hábiles] después de recibirlo. El celular está [sellado y sin uso|Producto sin usar].",
    "extra": ""
   },
   {
    "titulo": "Respuesta de la tienda",
    "descripcion": "Lo que le contestaron.",
    "tipo": "documento",
    "texto": "«Nuestra política es [no hacer devoluciones], solo cambios por otro producto.»",
    "extra": "SERVICIO AL CLIENTE"
   },
   {
    "titulo": "La norma",
    "descripcion": "Lo que dice el Estatuto del Consumidor.",
    "tipo": "documento",
    "texto": "«…el término máximo para ejercer el derecho de retracto será de cinco (5) días hábiles…»",
    "extra": "LEY 1480 DE 2011 · ART. 47"
   }
  ],
  "acierto": "¡Bien resuelto! Valentina tiene derecho de retracto.",
  "explicacion": "En las ventas a distancia, como las de internet, el comprador puede *retractarse dentro de los 5 días hábiles* siguientes a la entrega, sin dar explicaciones. Debe devolver el producto en el mismo estado, y la tienda tiene *máximo 30 días calendario* para devolverle el dinero.",
  "calculo": "Plazo de retracto | 5 días hábiles\nDías que pasaron | 3 días hábiles\n= Le deben devolver | 1800000",
  "nota": "La «política de no devoluciones» no vale frente a la ley. El transporte de la devolución lo paga Valentina, y si no le reembolsan puede quejarse ante la Superintendencia de Industria y Comercio.",
  "ley": "Artículo 47 de la Ley 1480 de 2011 (Estatuto del Consumidor).",
  "whatsapp": "Hola, jugué El Expediente en su página. Compré algo por internet y no me lo quieren recibir."
 },
 {
  "titulo": "La pensión de Don Rafael",
  "lugar": "SANTA MARTA",
  "area": "PENSIONES",
  "dificultad": 2,
  "historia": "Don Rafael era pensionado de Colpensiones y vivió sus últimos *siete años* con Nelly. Nunca se casaron.\n\nDon Rafael murió el mes pasado. Sus hijos, todos mayores y con trabajo, le dicen a Nelly que la pensión «no es para ella» porque no tenía papeles de matrimonio.",
  "pregunta": "¿Tiene Nelly derecho a la pensión de sobrevivientes?",
  "opcion_a": "No. Solo una esposa con matrimonio registrado puede recibirla.",
  "opcion_b": "Solo si tuvieron hijos juntos.",
  "opcion_c": "Sí. Como compañera permanente que convivió con él al menos 5 años antes de su muerte, tiene derecho.",
  "correcta": "C",
  "pistas": [
   {
    "titulo": "Resolución de pensión",
    "descripcion": "La pensión que recibía Don Rafael.",
    "tipo": "documento",
    "texto": "Pensión de vejez reconocida desde 2015. Estaba [pensionado al morir|Era pensionado].",
    "extra": "COLPENSIONES"
   },
   {
    "titulo": "Declaraciones",
    "descripcion": "Lo que dicen los vecinos.",
    "tipo": "documento",
    "texto": "Dos vecinos declaran que Rafael y Nelly [vivieron juntos siete años|Convivieron 7 años], bajo el mismo techo y como pareja.",
    "extra": ""
   },
   {
    "titulo": "Registro civil",
    "descripcion": "Estado civil de Don Rafael.",
    "tipo": "documento",
    "texto": "Rafael M. figura [soltero]. [No hay esposa ni otra compañera|Nadie más reclama].",
    "extra": ""
   },
   {
    "titulo": "Mensaje de Nelly",
    "descripcion": "Lo que le escribió al despacho.",
    "tipo": "mensaje",
    "texto": "Doctor, yo lo cuidé hasta el último día. Los hijos [ya están reclamando] y me dicen que me vaya.",
    "extra": "5:05 p. m."
   }
  ],
  "acierto": "¡Bien resuelto! Nelly sí tiene derecho a la pensión.",
  "explicacion": "La pensión de sobrevivientes también es para la *compañera permanente*, aunque no haya matrimonio. Debe probar que *convivió con el pensionado al menos 5 años* continuos antes de su muerte. Los hijos mayores de 25 años, que no estudian ni tienen invalidez, no tienen derecho.",
  "calculo": "Convivencia probada | 7 años\nMínimo exigido | 5 años\nMatrimonio | No se exige\nResultado | Tiene derecho",
  "nota": "Nelly debe pedirla a Colpensiones con las declaraciones de convivencia. Si se la niegan, puede acudir a un juez laboral.",
  "ley": "Artículos 46 y 47 de la Ley 100 de 1993, modificados por los artículos 12 y 13 de la Ley 797 de 2003.",
  "whatsapp": "Hola, jugué El Expediente en su página. Quiero saber si tengo derecho a una pensión de sobrevivientes."
 },
 {
  "titulo": "Divorcio sin pelear",
  "lugar": "SANTA MARTA",
  "area": "FAMILIA",
  "dificultad": 2,
  "historia": "Camilo y Diana llevan 10 años casados y tienen una hija de 8 años. Ya no se entienden, pero se llevan bien y están *de acuerdo en todo*: custodia, visitas, cuota y bienes.\n\nUn conocido les dijo que con una hija menor de edad «obligatoriamente tienen que ir a un juzgado», y eso puede tardar meses.",
  "pregunta": "¿Pueden divorciarse en una notaría?",
  "opcion_a": "No. Con hijos menores de edad el divorcio solo se hace ante un juez.",
  "opcion_b": "Sí. De mutuo acuerdo pueden hacerlo ante notario; como hay una hija menor, el defensor de familia da su concepto.",
  "opcion_c": "Sí, pero solo si renuncian a repartir los bienes.",
  "correcta": "B",
  "pistas": [
   {
    "titulo": "Acuerdo firmado",
    "descripcion": "Lo que pactaron.",
    "tipo": "documento",
    "texto": "Ambos [están de acuerdo|Mutuo acuerdo] en el divorcio, la custodia compartida, las visitas y una cuota de $900.000.",
    "extra": ""
   },
   {
    "titulo": "Registro civil de la hija",
    "descripcion": "Datos de la niña.",
    "tipo": "tabla",
    "texto": "Nombre | Sara\nEdad | [8 años|Hija menor de edad]\nNació en | [Barranquilla]"
   },
   {
    "titulo": "Nota de la notaría",
    "descripcion": "Lo que les dijeron.",
    "tipo": "documento",
    "texto": "«Recibimos la solicitud por medio de abogado. Como hay una menor, la enviamos al [defensor de familia|Concepto del defensor] para su concepto.»",
    "extra": "NOTARÍA · SANTA MARTA"
   },
   {
    "titulo": "Mensaje de Diana",
    "descripcion": "Lo que le escribió al despacho.",
    "tipo": "mensaje",
    "texto": "Doctora, queremos algo rápido y [sin escándalos]. ¿Se puede?",
    "extra": "9:40 a. m."
   }
  ],
  "acierto": "¡Bien resuelto! Pueden divorciarse en notaría.",
  "explicacion": "El divorcio de *mutuo acuerdo* se puede tramitar ante *notario* por medio de abogado. Cuando hay hijos menores de edad, el notario pide el *concepto del defensor de familia* sobre lo acordado para ellos. Es mucho más rápido que un proceso judicial.",
  "calculo": "Acuerdo entre los dos | Sí\nHija menor de edad | Sí\nConcepto del defensor | Obligatorio\nTrámite | Notaría",
  "nota": "En la misma escritura pueden liquidar la sociedad conyugal y dejar escrito todo lo de la niña.",
  "ley": "Artículo 34 de la Ley 962 de 2005 y Decreto 4436 de 2005.",
  "whatsapp": "Hola, jugué El Expediente en su página. Queremos divorciarnos de mutuo acuerdo."
 },
 {
  "titulo": "Tres años sin papeles",
  "lugar": "SANTA MARTA",
  "area": "FAMILIA",
  "dificultad": 3,
  "historia": "Mónica vivió *tres años* con Julián como pareja, sin casarse. En ese tiempo compraron entre los dos un apartamento que quedó a nombre de él.\n\nJulián murió hace cuatro meses. Ahora la familia de él dice que el apartamento es solo de los herederos y que Mónica «no era nada».",
  "pregunta": "¿Tiene Mónica derechos sobre el apartamento?",
  "opcion_a": "No. Sin matrimonio, lo que está a nombre de él es de sus herederos.",
  "opcion_b": "Sí, pero solo si vivieron juntos más de cinco años.",
  "opcion_c": "Sí. Con más de dos años de unión marital se presume la sociedad patrimonial: le toca la mitad de lo adquirido juntos.",
  "correcta": "C",
  "pistas": [
   {
    "titulo": "Declaraciones",
    "descripcion": "Lo que dicen los testigos.",
    "tipo": "documento",
    "texto": "Mónica y Julián [convivieron tres años|Unión de 3 años] como pareja, sin estar casados con nadie más.",
    "extra": ""
   },
   {
    "titulo": "Escritura",
    "descripcion": "Cuándo y cómo se compró.",
    "tipo": "tabla",
    "texto": "Compra | [2024|Comprado durante la unión]\nA nombre de | Julián R.\nValor | [$ 280.000.000]"
   },
   {
    "titulo": "Fallecimiento",
    "descripcion": "Cuánto tiempo ha pasado.",
    "tipo": "documento",
    "texto": "Julián murió [hace cuatro meses|Aún dentro del año]. La familia ya inició la sucesión en una notaría.",
    "extra": ""
   },
   {
    "titulo": "Mensaje de Mónica",
    "descripcion": "Lo que le escribió al despacho.",
    "tipo": "mensaje",
    "texto": "Doctor, yo pagué la mitad de la cuota inicial con mis [cesantías]. ¿Me quedo sin nada?",
    "extra": "10:12 p. m."
   }
  ],
  "acierto": "¡Bien resuelto! A Mónica le corresponde la mitad.",
  "explicacion": "Cuando una pareja convive en unión marital de hecho por *más de dos años*, se presume una *sociedad patrimonial*. Lo comprado durante la unión se reparte por mitades, aunque esté a nombre de uno solo. Hay que pedir la declaración dentro del *año siguiente* a la muerte o la separación.",
  "calculo": "Convivencia | 3 años\nMínimo para la sociedad | 2 años\nValor del apartamento | 280000000\n= Mitad para Mónica | 140000000",
  "nota": "Mónica debe actuar pronto: puede pedir que se declare la unión y la sociedad patrimonial, y hacerse parte en la sucesión.",
  "ley": "Artículos 2 y 8 de la Ley 54 de 1990, modificada por la Ley 979 de 2005.",
  "whatsapp": "Hola, jugué El Expediente en su página. Viví en unión libre y quiero saber mis derechos."
 },
 {
  "titulo": "La prima de Doña Carmen",
  "lugar": "SANTA MARTA",
  "area": "LABORAL",
  "dificultad": 1,
  "historia": "Doña Carmen trabaja hace dos años como empleada doméstica interna en una casa. Gana *el salario mínimo* y le pagan salud y pensión.\n\nEn diciembre preguntó por la prima y la patrona le dijo: «La prima es para los que trabajan en empresas, no para el servicio doméstico».",
  "pregunta": "¿Tiene Doña Carmen derecho a prima de servicios?",
  "opcion_a": "Sí. Los trabajadores domésticos tienen prima: un mes de salario por año, en dos pagos.",
  "opcion_b": "No. La prima solo se paga en empresas.",
  "opcion_c": "Solo si lleva más de cinco años en la misma casa.",
  "correcta": "A",
  "pistas": [
   {
    "titulo": "Contrato",
    "descripcion": "Qué hace y cuánto gana.",
    "tipo": "tabla",
    "texto": "Cargo | [Empleada doméstica|Trabajadora doméstica]\nSalario | [Mínimo legal|Salario mínimo]\nDesde | Noviembre de 2024"
   },
   {
    "titulo": "Planilla",
    "descripcion": "Lo que le pagan.",
    "tipo": "documento",
    "texto": "La patrona paga [salud y pensión] cada mes. No hay registro de [ningún pago de prima|Nunca le han pagado prima].",
    "extra": ""
   },
   {
    "titulo": "Mensaje de la patrona",
    "descripcion": "Lo que le respondió.",
    "tipo": "mensaje",
    "texto": "Carmen, la prima es para los de empresa. Aquí le doy [un detallito] en diciembre y ya.",
    "extra": "6:00 p. m."
   },
   {
    "titulo": "Mensaje de Carmen",
    "descripcion": "Lo que le escribió al despacho.",
    "tipo": "mensaje",
    "texto": "Doctora, ¿es verdad que a nosotras no nos toca prima? Yo [vivo en la casa].",
    "extra": "9:15 p. m."
   }
  ],
  "acierto": "¡Bien resuelto! Doña Carmen sí tiene prima.",
  "explicacion": "La Ley 1788 de 2016 extendió la *prima de servicios* a las trabajadoras del servicio doméstico, choferes de servicio familiar y otros. Equivale a *30 días de salario por año*: la mitad a más tardar el 30 de junio y la otra mitad en los primeros veinte días de diciembre.",
  "calculo": "Salario mínimo 2026 | 1750905\n÷ 2 pagos al año | Junio y diciembre\n= Cada pago de prima | 875453",
  "nota": "Si no le pagaron primas de años anteriores, Doña Carmen puede reclamarlas hasta tres años hacia atrás.",
  "ley": "Artículo 306 del Código Sustantivo del Trabajo, modificado por la Ley 1788 de 2016.",
  "whatsapp": "Hola, jugué El Expediente en su página. Trabajo en servicio doméstico y quiero saber mis derechos."
 },
 {
  "titulo": "Renuncié, ¿y ahora qué?",
  "lugar": "SANTA MARTA",
  "area": "LABORAL",
  "dificultad": 1,
  "historia": "Felipe trabajó dos años como vendedor con contrato a término indefinido. Consiguió un mejor trabajo y *renunció* con una carta.\n\nLa empresa le dijo que, como fue él quien renunció, «pierde todo» y no le van a pagar liquidación.",
  "pregunta": "¿Qué le deben pagar a Felipe?",
  "opcion_a": "Nada. Quien renuncia pierde la liquidación.",
  "opcion_b": "Todo, incluida una indemnización por terminar el contrato.",
  "opcion_c": "Su liquidación: salarios pendientes, cesantías, intereses, prima y vacaciones, pero no indemnización.",
  "correcta": "C",
  "pistas": [
   {
    "titulo": "Carta de renuncia",
    "descripcion": "Lo que escribió Felipe.",
    "tipo": "documento",
    "texto": "«Presento mi [renuncia voluntaria|Renunció él mismo] al cargo de vendedor a partir del 30 de octubre…»",
    "extra": ""
   },
   {
    "titulo": "Contrato",
    "descripcion": "Cómo estaba vinculado.",
    "tipo": "tabla",
    "texto": "Tipo | [Término indefinido]\nAntigüedad | 2 años\nSalario | [$ 2.100.000]"
   },
   {
    "titulo": "Pagos pendientes",
    "descripcion": "Lo que no le han pagado.",
    "tipo": "documento",
    "texto": "No le han pagado las [cesantías del último año|Prestaciones pendientes], la prima del semestre ni [15 días de vacaciones|Vacaciones pendientes].",
    "extra": ""
   },
   {
    "titulo": "Mensaje de Felipe",
    "descripcion": "Lo que le escribió al despacho.",
    "tipo": "mensaje",
    "texto": "Doctor, me dijeron que por renunciar [pierdo todo]. ¿Eso es así?",
    "extra": "7:48 p. m."
   }
  ],
  "acierto": "¡Bien resuelto! Felipe tiene derecho a su liquidación.",
  "explicacion": "Renunciar *no hace perder* las prestaciones ya ganadas. Al terminar el contrato, por la causa que sea, se pagan salarios pendientes, cesantías, intereses sobre cesantías, prima y vacaciones. Lo único que no le corresponde es la *indemnización por despido*, porque fue él quien terminó el contrato.",
  "calculo": "Cesantías, intereses y prima | Sí\nVacaciones pendientes | Sí\nIndemnización | No\nResultado | Liquidación completa",
  "nota": "Si la empresa no paga al terminar el contrato, puede tener que pagar una sanción de un día de salario por cada día de retraso.",
  "ley": "Artículos 64, 65, 186, 249 y 306 del Código Sustantivo del Trabajo y Ley 52 de 1975.",
  "whatsapp": "Hola, jugué El Expediente en su página. Renuncié y no me quieren pagar la liquidación."
 },
 {
  "titulo": "La foto que no era de él",
  "lugar": "SANTA MARTA",
  "area": "TRÁNSITO",
  "dificultad": 3,
  "historia": "A Ricardo le llegó una fotomulta por exceso de velocidad. El carro está a su nombre, pero ese día lo manejaba su hermano.\n\nEn el tránsito le dicen que «el dueño del carro siempre responde» y que pague.",
  "pregunta": "¿Debe pagar Ricardo solo por ser el dueño del carro?",
  "opcion_a": "Sí. El propietario siempre responde por las fotomultas de su carro.",
  "opcion_b": "No. La Corte dijo que no se puede sancionar al dueño solo por serlo: hay que identificar a quien manejaba.",
  "opcion_c": "Sí, pero con el 50 % de descuento.",
  "correcta": "B",
  "pistas": [
   {
    "titulo": "Fotomulta",
    "descripcion": "La notificación que le llegó.",
    "tipo": "documento",
    "texto": "Infracción por exceso de velocidad detectada por cámara. Se impone la sanción al [propietario del vehículo|Sancionan al dueño].",
    "extra": "SECRETARÍA DE TRÁNSITO"
   },
   {
    "titulo": "La foto",
    "descripcion": "Lo que se ve en la imagen.",
    "tipo": "documento",
    "texto": "Se ve la placa del carro. [No se distingue al conductor|No identificaron al conductor]. Hora: [3:15 p. m.].",
    "extra": ""
   },
   {
    "titulo": "Constancia laboral",
    "descripcion": "Dónde estaba Ricardo.",
    "tipo": "documento",
    "texto": "Según su empleador, Ricardo estaba [trabajando en su oficina|Él no manejaba] a esa hora.",
    "extra": ""
   },
   {
    "titulo": "Mensaje de Ricardo",
    "descripcion": "Lo que le escribió al despacho.",
    "tipo": "mensaje",
    "texto": "Doctora, el carro lo tenía mi hermano. ¿Me toca pagar por él?",
    "extra": "[8:05 p. m.]"
   }
  ],
  "acierto": "¡Bien resuelto! El dueño no responde automáticamente.",
  "explicacion": "En la sentencia C-038 de 2020, la Corte Constitucional declaró inconstitucional que el propietario respondiera automáticamente por las fotomultas. La responsabilidad es *personal*: el tránsito debe *identificar a quien cometió la infracción* y darle la oportunidad de defenderse.",
  "calculo": "Conductor identificado | No\nRicardo manejaba | No\nSanción automática | No permitida\nResultado | Puede defenderse",
  "nota": "Ricardo debe presentar sus descargos dentro del plazo que indica la notificación, explicando que él no conducía.",
  "ley": "Sentencia C-038 de 2020 de la Corte Constitucional, sobre el artículo 8 de la Ley 1843 de 2017.",
  "whatsapp": "Hola, jugué El Expediente en su página. Me llegó una fotomulta y yo no iba manejando."
 },
 {
  "titulo": "Pague rápido, pague menos",
  "lugar": "SANTA MARTA",
  "area": "TRÁNSITO",
  "dificultad": 1,
  "historia": "A Natalia le hicieron un comparendo por estacionar en un sitio prohibido. Lo recibió hace *tres días hábiles* y la multa es de unos *$600.000*.\n\nElla acepta que se equivocó y quiere pagar ya, pero no sabe si tiene algún beneficio o si le toca pagar el valor completo.",
  "pregunta": "¿Qué beneficio tiene Natalia si paga ya?",
  "opcion_a": "Ninguno. Las multas se pagan completas.",
  "opcion_b": "Un descuento del 25 %, sin importar cuándo pague.",
  "opcion_c": "Un descuento del 50 % si hace el curso pedagógico y paga dentro de los primeros 5 días hábiles.",
  "correcta": "C",
  "pistas": [
   {
    "titulo": "Comparendo",
    "descripcion": "El papel que le dieron.",
    "tipo": "documento",
    "texto": "Infracción: estacionar en [sitio prohibido|Acepta la infracción]. Notificado hace [3 días hábiles|Va en el día 3].",
    "extra": ""
   },
   {
    "titulo": "Valor de la multa",
    "descripcion": "Cuánto cuesta.",
    "tipo": "tabla",
    "texto": "Valor aproximado | $ 600.000\nPlaca | [Terminada en 4]"
   },
   {
    "titulo": "Curso pedagógico",
    "descripcion": "Lo que ofrece el tránsito.",
    "tipo": "documento",
    "texto": "Hay cupos para el [curso sobre normas de tránsito|Puede hacer el curso] esta semana.",
    "extra": ""
   },
   {
    "titulo": "Mensaje de Natalia",
    "descripcion": "Lo que le escribió al despacho.",
    "tipo": "mensaje",
    "texto": "Doctor, sí me equivoqué, ¿pero hay [alguna rebaja]?",
    "extra": "12:30 p. m."
   }
  ],
  "acierto": "¡Bien resuelto! Natalia paga la mitad.",
  "explicacion": "Quien acepta la infracción, hace el *curso pedagógico* y paga dentro de los *5 días hábiles* siguientes recibe un *descuento del 50 %*. Si lo hace entre el día 6 y el 20, el descuento es del 25 %.",
  "calculo": "Valor de la multa | 600000\nDescuento con curso | 50 %\n= Paga | 300000",
  "nota": "Si Natalia no estuviera de acuerdo con el comparendo, en vez de pagar podría pedir audiencia para defenderse.",
  "ley": "Artículo 136 de la Ley 769 de 2002 (Código Nacional de Tránsito) y sus modificaciones.",
  "whatsapp": "Hola, jugué El Expediente en su página. Tengo un comparendo y quiero saber cómo pagar menos."
 },
 {
  "titulo": "La EPS dijo que no",
  "lugar": "SANTA MARTA",
  "area": "ADMINISTRATIVO",
  "dificultad": 2,
  "historia": "Hernán tiene 68 años y su médico de la EPS le ordenó una *cirugía de cadera* prioritaria porque casi no puede caminar.\n\nLa EPS se la negó por escrito: «no hay agenda», que vuelva a pedirla en seis meses.",
  "pregunta": "¿Qué puede hacer Hernán y cuánto se demora?",
  "opcion_a": "Presentar una tutela por su derecho a la salud; el juez debe decidir en máximo 10 días.",
  "opcion_b": "Esperar los seis meses: la EPS decide cuándo hay agenda.",
  "opcion_c": "Demandar a la EPS en un proceso ordinario, que dura unos dos años.",
  "correcta": "A",
  "pistas": [
   {
    "titulo": "Orden médica",
    "descripcion": "Lo que ordenó su médico.",
    "tipo": "documento",
    "texto": "Se ordena [reemplazo total de cadera|Cirugía ordenada por su médico] con carácter prioritario. Paciente de [68 años|Adulto mayor].",
    "extra": "IPS DE LA EPS"
   },
   {
    "titulo": "Respuesta de la EPS",
    "descripcion": "Lo que le contestaron.",
    "tipo": "documento",
    "texto": "«No hay agenda disponible. Solicitar nuevamente [en seis meses|Negativa sin razón médica].»",
    "extra": "EPS · ATENCIÓN AL USUARIO"
   },
   {
    "titulo": "Historia clínica",
    "descripcion": "Cómo está Hernán.",
    "tipo": "documento",
    "texto": "Dolor severo. Camina con [bastón]. Riesgo de caídas.",
    "extra": ""
   },
   {
    "titulo": "Mensaje de la hija",
    "descripcion": "Lo que escribió al despacho.",
    "tipo": "mensaje",
    "texto": "Doctor, mi papá ya no duerme del dolor. [Tiene Sisbén], ¿eso cambia algo?",
    "extra": "10:50 p. m."
   }
  ],
  "acierto": "¡Bien resuelto! La tutela es el camino.",
  "explicacion": "La salud es un *derecho fundamental*. Cuando la EPS niega o demora un servicio ordenado por el médico tratante, se puede presentar una *acción de tutela*, sin abogado. El juez tiene *10 días* para decidir y puede ordenar la cirugía de inmediato.",
  "calculo": "Orden del médico tratante | Sí\nNegativa de la EPS | Sin razón médica\nPlazo del juez | 10 días\nCamino | Tutela",
  "nota": "Si la EPS no cumple el fallo, se puede pedir un incidente de desacato, que puede terminar en multa o arresto para los responsables.",
  "ley": "Artículo 86 de la Constitución, Decreto 2591 de 1991 (art. 29) y Ley 1751 de 2015 (Ley Estatutaria de Salud).",
  "whatsapp": "Hola, jugué El Expediente en su página. La EPS me niega un servicio que me ordenó el médico."
 },
 {
  "titulo": "El embargo que siguió",
  "lugar": "SANTA MARTA",
  "area": "INSOLVENCIA",
  "dificultad": 3,
  "historia": "Gloria es enfermera asalariada. Debe *$180.000.000* entre bancos y una cooperativa, y pidió la insolvencia de persona natural no comerciante.\n\nEl centro de conciliación ya *aceptó* su solicitud. Aun así, un banco siguió el proceso ejecutivo y le mantiene el embargo del salario.",
  "pregunta": "¿Puede el banco seguir con el cobro?",
  "opcion_a": "Sí. Cada acreedor sigue su proceso hasta que haya un acuerdo.",
  "opcion_b": "No. Con la aceptación del trámite, los procesos de cobro se suspenden y no se pueden iniciar nuevos.",
  "opcion_c": "Sí, pero solo puede embargar la mitad del salario.",
  "correcta": "B",
  "pistas": [
   {
    "titulo": "Auto de aceptación",
    "descripcion": "Lo que decidió el conciliador.",
    "tipo": "documento",
    "texto": "Se acepta la solicitud de negociación de deudas de Gloria P. [Fecha: 02/09/2026|Trámite aceptado]. Deudas por [$ 180.000.000].",
    "extra": "CENTRO DE CONCILIACIÓN · SANTA MARTA"
   },
   {
    "titulo": "Proceso del banco",
    "descripcion": "Lo que pasó en el juzgado.",
    "tipo": "documento",
    "texto": "El [banco continuó el proceso ejecutivo|Cobro después de la aceptación] en octubre de 2026 y mantuvo el embargo.",
    "extra": "JUZGADO CIVIL MUNICIPAL"
   },
   {
    "titulo": "Comunicación",
    "descripcion": "A quién se le avisó.",
    "tipo": "documento",
    "texto": "El conciliador [comunicó la aceptación|Juzgado y acreedores avisados] a todos los acreedores y a los juzgados.",
    "extra": ""
   },
   {
    "titulo": "Mensaje de Gloria",
    "descripcion": "Lo que le escribió al despacho.",
    "tipo": "mensaje",
    "texto": "Doctor, pensé que con la insolvencia [me iban a perdonar todo]. ¿Por qué me siguen quitando?",
    "extra": "9:30 p. m."
   }
  ],
  "acierto": "¡Bien resuelto! El cobro del banco debe suspenderse.",
  "explicacion": "Desde que se *acepta* la solicitud de negociación de deudas, no se pueden iniciar nuevos procesos ejecutivos contra el deudor y los que estén en curso *se suspenden*. Así puede negociar un acuerdo con todos sus acreedores a la vez. La insolvencia no perdona las deudas: las reorganiza.",
  "calculo": "Deuda total | 180000000\nAceptación del trámite | 02/09/2026\nCobro del banco | Octubre de 2026\nResultado | Debe suspenderse",
  "nota": "Gloria, por medio del conciliador o de su abogado, le informa al juzgado para que suspenda el proceso y deje de aplicar el embargo.",
  "ley": "Artículo 545 del Código General del Proceso, con los cambios de la Ley 2445 de 2025.",
  "whatsapp": "Hola, jugué El Expediente en su página. Estoy en insolvencia y me siguen cobrando."
 },
 {
  "titulo": "La nevera que se dañó",
  "lugar": "SANTA MARTA",
  "area": "CONTRACTUAL",
  "dificultad": 2,
  "historia": "Jairo compró una nevera de *$2.600.000* en un almacén. A los *cuatro meses* dejó de enfriar.\n\nEn el almacén le dicen que no tiene garantía porque «no compró la garantía extendida», y que la reparación le cuesta $450.000.",
  "pregunta": "¿Tiene Jairo garantía?",
  "opcion_a": "No. Sin garantía extendida, la tienda solo responde el primer mes.",
  "opcion_b": "Sí, pero debe pagar la mitad de la reparación.",
  "opcion_c": "Sí. Todo producto tiene garantía legal; si el fabricante no fija otro plazo, es de un año y la reparación es gratis.",
  "correcta": "C",
  "pistas": [
   {
    "titulo": "Factura",
    "descripcion": "Cuándo compró.",
    "tipo": "tabla",
    "texto": "Producto | Nevera no frost\nValor | $ 2.600.000\nFecha | [Julio de 2026|Comprada hace 4 meses]\nGarantía extendida | [No compró]"
   },
   {
    "titulo": "Informe técnico",
    "descripcion": "Qué tiene la nevera.",
    "tipo": "documento",
    "texto": "Falla en el [compresor por defecto de fábrica|Defecto del producto]. Sin golpes ni mal uso.",
    "extra": ""
   },
   {
    "titulo": "Manual",
    "descripcion": "Lo que dice el fabricante.",
    "tipo": "documento",
    "texto": "El manual [no fija un plazo de garantía|Sin plazo del fabricante] distinto al legal.",
    "extra": ""
   },
   {
    "titulo": "Mensaje de Jairo",
    "descripcion": "Lo que le escribió al despacho.",
    "tipo": "mensaje",
    "texto": "Doctora, la usé cuatro meses nada más. ¿Me toca pagar?",
    "extra": "[4:20 p. m.]"
   }
  ],
  "acierto": "¡Bien resuelto! Jairo tiene garantía legal.",
  "explicacion": "La *garantía legal* es obligatoria y gratuita: no hay que comprarla. Cubre la reparación sin costo de transporte ni repuestos. Si el fabricante no dice otra cosa, dura *un año* desde la entrega. Si la falla se repite, se puede pedir el cambio del producto o la devolución del dinero.",
  "calculo": "Garantía legal | 1 año\nTiempo de uso | 4 meses\nCosto de la reparación | $ 0\nResultado | Cubierto",
  "nota": "Si el almacén se niega, Jairo puede presentar una demanda de protección al consumidor ante la Superintendencia de Industria y Comercio, sin abogado.",
  "ley": "Artículos 7, 8 y 11 de la Ley 1480 de 2011 (Estatuto del Consumidor).",
  "whatsapp": "Hola, jugué El Expediente en su página. Un producto se dañó y no me quieren dar garantía."
 },
 {
  "titulo": "La pensión de invalidez",
  "lugar": "SANTA MARTA",
  "area": "PENSIONES",
  "dificultad": 3,
  "historia": "Orlando, de 48 años, sufrió un accidente fuera del trabajo. La junta médica calificó su *pérdida de capacidad laboral en 55 %*.\n\nEn los *tres años* antes del accidente cotizó *62 semanas*. Su fondo le dice que «está muy joven para pensionarse».",
  "pregunta": "¿Tiene Orlando derecho a pensión de invalidez?",
  "opcion_a": "Sí. Tiene más del 50 % de pérdida de capacidad y más de 50 semanas cotizadas en los tres años anteriores.",
  "opcion_b": "No. Para pensionarse hay que tener la edad de la pensión de vejez.",
  "opcion_c": "Solo si el accidente hubiera sido en el trabajo.",
  "correcta": "A",
  "pistas": [
   {
    "titulo": "Dictamen de la junta",
    "descripcion": "La calificación de Orlando.",
    "tipo": "documento",
    "texto": "Pérdida de capacidad laboral: [55 %|Más del 50 %]. Origen: común.",
    "extra": "JUNTA REGIONAL DE CALIFICACIÓN DE INVALIDEZ"
   },
   {
    "titulo": "Historia laboral",
    "descripcion": "Semanas cotizadas.",
    "tipo": "tabla",
    "texto": "Semanas en los últimos 3 años | [62|Más de 50 semanas recientes]\nTotal de semanas | 610\nFondo | [Colpensiones]"
   },
   {
    "titulo": "Fecha de estructuración",
    "descripcion": "Desde cuándo está la invalidez.",
    "tipo": "documento",
    "texto": "La invalidez se estructuró el [día del accidente|Semanas antes de la invalidez], en marzo de 2026.",
    "extra": ""
   },
   {
    "titulo": "Mensaje de Orlando",
    "descripcion": "Lo que le escribió al despacho.",
    "tipo": "mensaje",
    "texto": "Doctor, tengo [48 años] y dos hijos. ¿De qué voy a vivir?",
    "extra": "6:45 p. m."
   }
  ],
  "acierto": "¡Bien resuelto! Orlando tiene derecho a la pensión de invalidez.",
  "explicacion": "La pensión de invalidez no depende de la edad. Se exige una *pérdida de capacidad laboral del 50 % o más* y haber cotizado *50 semanas en los tres años* anteriores a la fecha en que se estructuró la invalidez.",
  "calculo": "Pérdida de capacidad | 55 % (mín. 50 %)\nSemanas en 3 años | 62 (mín. 50)\nEdad | No se exige\nResultado | Tiene derecho",
  "nota": "Orlando debe pedirla al fondo con el dictamen en firme. Si se la niegan, puede reclamar ante un juez laboral.",
  "ley": "Artículos 38 y 39 de la Ley 100 de 1993; el artículo 39 fue modificado por la Ley 860 de 2003.",
  "whatsapp": "Hola, jugué El Expediente en su página. Tengo una pérdida de capacidad laboral y quiero saber si me pensiono."
 }
];
