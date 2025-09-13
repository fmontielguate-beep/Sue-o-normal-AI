import type { CourseModule } from './types';

export const COURSE_MODULES: CourseModule[] = [
  {
    title: 'Módulo 1: Introducción y Rango de Normalidad',
    content: `
      <h3 class="text-xl font-semibold text-slate-700 mb-3">Introducción</h3>
      <p class="mb-4">Los problemas relacionados con el sueño son una causa frecuente de consulta en pediatría. Una calidad de sueño deficiente se asocia con problemas de comportamiento, obesidad y lesiones accidentales. El sueño es una función vital, y su alteración puede ser tanto la causa primaria de una consulta como una manifestación secundaria de otras patologías como asma, reflujo gastroesofágico, eczema o ansiedad.</p>
      <p class="mb-4">Es fundamental que como profesionales de la salud tomemos en serio las preocupaciones de los padres y estemos preparados para responder a sus preguntas de manera informada y útil.</p>
      <h3 class="text-xl font-semibold text-slate-700 mb-3">Rango de Normalidad</h3>
      <p class="mb-4">Es crucial manejar tanto la experiencia subjetiva de los padres como los problemas objetivamente identificados. La duración del sueño varía significativamente con la edad:</p>
      <ul class="list-disc list-inside mb-4 pl-4 space-y-2">
        <li><strong>6 meses:</strong> 10-17 horas diarias.</li>
        <li><strong>11 años:</strong> 8-11 horas diarias.</li>
      </ul>
      <p class="mb-4">Si un niño se desarrolla bien física y mentalmente, es probable que esté durmiendo lo suficiente. En cuanto a la latencia de inicio del sueño (el tiempo que se tarda en dormirse), el promedio es de <strong>19 minutos</strong> para niños de 0 a 2 años y de <strong>17 minutos</strong> para niños de 3 a 12 años. Una latencia significativamente mayor (más de 30-45 minutos) puede justificar una evaluación más profunda.</p>
    `,
    summary: 'Este módulo introduce la importancia del sueño en la salud infantil, las consecuencias de un sueño inadecuado y establece los parámetros normales de duración y latencia del sueño según la edad.',
    questions: [
      {
        text: 'Según el artículo, ¿a partir de qué latencia de inicio del sueño se debería considerar una evaluación e intervención más profunda?',
        options: ['Más de 15 minutos', 'Más de 20 minutos', 'Más de 30-45 minutos', 'Cualquier latencia reportada por los padres'],
        correctOption: 2,
      },
      {
        text: 'Un padre informa que su hijo de 8 años duerme 9 horas cada noche pero presenta dificultades de atención en la escuela. Según el texto, ¿cuál es la consideración inicial más apropiada?',
        options: ['Asegurar que 9 horas es suficiente y buscar otras causas para la falta de atención.', 'Considerar que aunque 9 horas está en el rango normal, podría haber consecuencias de una privación de sueño relativa o mala calidad del mismo.', 'Recomendar inmediatamente un estudio del sueño (polisomnografía).', 'Indicar que el problema es puramente conductual y no relacionado con el sueño.'],
        correctOption: 1,
      },
      {
        text: '¿Cuál de las siguientes afirmaciones sobre la duración del sueño es la más precisa según la evidencia presentada?',
        options: ['Todos los niños de 11 años necesitan exactamente 8 horas de sueño.', 'La duración del sueño aumenta progresivamente desde el nacimiento hasta la adolescencia.', 'Un niño de 6 meses que duerme 10 horas diarias está durmiendo menos de lo normal.', 'Existe una variabilidad significativa en la duración normal del sueño, que cambia a lo largo de la vida.'],
        correctOption: 3,
      },
      {
        text: 'Una de las asociaciones de la falta de sueño en niños mencionada en la introducción es:',
        options: ['Mejora del rendimiento académico', 'Obesidad y lesiones accidentales', 'Disminución de la hiperactividad', 'Fortalecimiento del sistema inmune'],
        correctOption: 1,
      },
      {
        text: '¿Cuál es la latencia de inicio de sueño promedio para un niño en edad preescolar (3-5 años)?',
        options: ['Menos de 10 minutos', 'Aproximadamente 17 minutos', 'Aproximadamente 19 minutos', 'Más de 25 minutos'],
        correctOption: 1,
      },
    ],
  },
  {
    title: 'Módulo 2: Despertares Nocturnos y Preguntas Frecuentes',
    content: `
      <h3 class="text-xl font-semibold text-slate-700 mb-3">El niño que se despierta por la noche</h3>
      <p class="mb-4">Los despertares nocturnos son una parte normal del ciclo del sueño. Muchos niños se despiertan brevemente hasta 4-5 veces por noche sin que sus padres se den cuenta. El problema no es el despertar en sí, sino la incapacidad del niño para volver a dormirse de forma autónoma. Los problemas de sueño afectan hasta al 25% de los niños en edad escolar con desarrollo típico y hasta al 80% de los niños con trastornos del neurodesarrollo.</p>
      <h3 class="text-xl font-semibold text-slate-700 mb-3">Preguntas Frecuentes (Tricky Questions)</h3>
      <p class="font-semibold text-slate-600 mb-2">¿Está bien dejar que mi hijo llore hasta dormirse?</p>
      <p class="mb-4">Las técnicas de "entrenamiento del sueño", como el llanto controlado, son ampliamente utilizadas. La más extrema es la <strong>"extinción"</strong>, que consiste en dejar llorar al niño hasta que se detenga. Una versión más moderada es la "extinción gradual", donde los padres atienden al niño en intervalos de tiempo crecientes. Estas técnicas han demostrado ser eficaces, pero no se recomiendan en lactantes menores de 6 meses.</p>
      <p class="font-semibold text-slate-600 mb-2">¿Está bien que mi hijo duerma en mi cama (colecho)?</p>
      <p class="mb-4">El colecho es una práctica culturalmente variable. En las sociedades occidentales, es menos común debido a las expectativas culturales y su asociación con el síndrome de muerte súbita del lactante (SMSL). El riesgo de SMSL aumenta significativamente si los padres fuman, han consumido alcohol, o si el colecho se realiza en un sofá. La recomendación más segura para los lactantes menores de 6 meses es dormir boca arriba, en su propia cuna, en la misma habitación que sus cuidadores.</p>
    `,
    summary: 'Este módulo aborda los despertares nocturnos como parte normal del ciclo de sueño y discute dos de las preguntas más comunes de los padres: las técnicas de entrenamiento del sueño (llanto controlado) y el colecho, analizando su eficacia y riesgos.',
    questions: [
      {
        text: '¿Cuál es la recomendación clave del texto con respecto a la implementación de intervenciones conductuales como la "extinción gradual"?',
        options: ['Son seguras y efectivas a cualquier edad, incluyendo recién nacidos.', 'No se recomiendan para lactantes menores de 6 meses.', 'Deben ser la primera línea de tratamiento antes de evaluar la higiene del sueño.', 'Un estudio a 5 años demostró efectos adversos psicosociales.'],
        correctOption: 1,
      },
      {
        text: 'Según las guías citadas, ¿cuál es el escenario de colecho de MAYOR RIESGO para SMSL en un lactante de 3 meses?',
        options: ['Colecho en la cama con padres no fumadores y sin consumo de alcohol.', 'Colecho en un sofá con uno de los padres.', 'Colecho en la cama con un padre que fuma, aunque no lo haga en la habitación.', 'Tanto B como C representan escenarios de riesgo significativamente elevado.'],
        correctOption: 3,
      },
      {
        text: 'El problema principal en los despertares nocturnos problemáticos no es el despertar en sí, sino:',
        options: ['La frecuencia de los despertares, que no debe exceder 2 por noche.', 'La duración de cada despertar, que no debe ser mayor a 5 minutos.', 'La incapacidad del niño para volver a dormirse de forma autónoma.', 'El llanto asociado al despertar, que indica malestar físico.'],
        correctOption: 2,
      },
       {
        text: '¿Qué porcentaje de niños con trastornos del neurodesarrollo pueden presentar problemas de sueño?',
        options: ['Hasta 25%', 'Hasta 50%', 'Hasta 80%', 'Menos del 10%'],
        correctOption: 2,
      },
      {
        text: 'La recomendación de seguridad más importante para un lactante menor de 6 meses es:',
        options: ['Dormir en la cama de sus padres si no fuman.', 'Dormir boca abajo en su cuna.', 'Dormir en su propia cuna, boca arriba, en la habitación de los padres.', 'Dormir en una habitación separada para fomentar la independencia.'],
        correctOption: 2,
      },
    ],
  },
  {
    title: 'Módulo 3: Condiciones Específicas y Señales de Alarma',
    content: `
      <h3 class="text-xl font-semibold text-slate-700 mb-3">Condiciones Específicas del Sueño (Tabla 1)</h3>
      <ul class="list-disc list-inside mb-4 pl-4 space-y-2">
        <li><strong>Parasomnias de arousal parcial (terrores nocturnos, sonambulismo):</strong> Ocurren generalmente en el primer tercio de la noche. Suelen ser benignos, y el manejo se centra en la seguridad del entorno y la reaseguración familiar.</li>
        <li><strong>Apnea obstructiva del sueño (AOS):</strong> Caracterizada por ronquidos, pausas respiratorias y somnolencia diurna. Puede ser un factor contribuyente a la enuresis. Requiere evaluación especializada.</li>
        <li><strong>Síndrome de piernas inquietas (SPI):</strong> Sensación imperiosa de mover las piernas, asociada a síntomas sensoriales. Puede estar relacionado con deficiencia de hierro (ferritina <50 µg/L) y a menudo se interpreta erróneamente como "dolores de crecimiento".</li>
      </ul>
      <h3 class="text-xl font-semibold text-slate-700 mb-3">Señales de Alarma (Red Flags - Tabla 2)</h3>
      <p class="mb-4">Es vital reconocer características que sugieren una patología subyacente más seria:</p>
      <ul class="list-disc list-inside mb-4 pl-4 space-y-2">
        <li><strong>Sospecha de crisis epilépticas nocturnas:</strong> Movimientos estereotipados, múltiples episodios por noche, ocurrencia predominante después del primer tercio del sueño, o inicio y fin súbitos del evento. El umbral para la evaluación debe ser menor en niños con desarrollo atípico.</li>
        <li><strong>Somnolencia diurna excesiva:</strong> La incapacidad constante para mantenerse despierto durante el día (incluso en actividades de interés) no es normal y debe investigarse, considerando narcolepsia o AOS.</li>
        <li><strong>Cambio conductual diurno significativo:</strong> Si el problema de sueño se asocia a un cambio importante en el comportamiento, se debe considerar una evaluación completa del neurodesarrollo.</li>
      </ul>
    `,
    summary: 'Este módulo detalla condiciones específicas como parasomnias, apnea del sueño y síndrome de piernas inquietas. Además, se enfoca en las "señales de alarma" que deben alertar al clínico sobre la posibilidad de condiciones más graves, como epilepsia nocturna o narcolepsia.',
    questions: [
      {
        text: 'En un niño con síntomas de Síndrome de Piernas Inquietas, ¿qué nivel de ferritina sérica justificaría considerar una prueba terapéutica con hierro?',
        options: ['Cualquier nivel por debajo del rango normal de laboratorio.', 'Menos de 100 µg/L', 'Menos de 50 µg/L', 'El nivel de ferritina no es relevante en el manejo del SPI pediátrico.'],
        correctOption: 2,
      },
      {
        text: '¿Qué característica diferencia más claramente una posible crisis epiléptica nocturna de una parasomnia de arousal parcial típica?',
        options: ['El niño no recuerda el evento por la mañana.', 'El evento ocurre en el primer tercio de la noche.', 'El evento consiste en movimientos estereotipados y ocurre varias veces durante la noche.', 'El niño parece asustado y grita durante el evento.'],
        correctOption: 2,
      },
      {
        text: 'Un niño de 15 años, con obesidad severa, presenta enuresis nocturna de reciente aparición. Según el caso de estudio presentado, ¿qué patología del sueño debe sospecharse prioritariamente?',
        options: ['Sonambulismo complejo', 'Narcolepsia', 'Apnea obstructiva del sueño (AOS)', 'Terrores nocturnos'],
        correctOption: 2,
      },
      {
        text: '¿En qué momento de la noche es más característico que ocurran las parasomnias como los terrores nocturnos?',
        options: ['Justo antes de despertar por la mañana', 'En el primer tercio de la noche', 'De manera uniforme durante toda la noche', 'Durante las siestas diurnas'],
        correctOption: 1,
      },
      {
        text: 'La incapacidad persistente para mantenerse despierto durante el día, incluso en actividades de interés, es una señal de alarma que podría sugerir:',
        options: ['Ansiedad por separación', 'Una dieta alta en carbohidratos', 'Narcolepsia o AOS severa', 'Simplemente aburrimiento'],
        correctOption: 2,
      },
    ],
  },
    {
    title: 'Módulo 4: Intervenciones y Manejo Conductual',
    content: `
      <h3 class="text-xl font-semibold text-slate-700 mb-3">Fundamentos de una Buena Higiene del Sueño (Box 2)</h3>
      <p class="mb-4">La base para un sueño de buena calidad es el desarrollo de hábitos y rutinas saludables. Esto incluye:</p>
      <ul class="list-disc list-inside mb-4 pl-4 space-y-2">
        <li><strong>Horario consistente:</strong> Mantener una hora de acostarse y levantarse regular.</li>
        <li><strong>Actividad física:</strong> El ejercicio durante la tarde mejora la calidad del sueño.</li>
        <li><strong>Evitar estimulantes:</strong> No consumir azúcar o cafeína cerca de la hora de dormir.</li>
        <li><strong>Rutina de relajación:</strong> Una hora de actividades tranquilas (leer, juegos de mesa) antes de acostarse.</li>
        <li><strong>Sin pantallas:</strong> Evitar televisores, tabletas y teléfonos al menos 1 hora antes de dormir. La luz azul de las pantallas interfiere con la producción de melatonina.</li>
        <li><strong>Ambiente adecuado:</strong> Dormitorio oscuro, silencioso y a una temperatura confortable. Si se necesita una luz nocturna, se prefiere la luz de color rojo.</li>
        <li><strong>Autonomía al dormir:</strong> Fomentar que el niño se duerma solo en su propia cama, usando un objeto de transición (ej. un peluche) si es necesario.</li>
      </ul>
      <h3 class="text-xl font-semibold text-slate-700 mb-3">Sugerencias de Manejo Estructurado</h3>
      <p class="mb-4">Para niños que necesitan un padre presente para dormirse, se recomienda una <strong>retirada gradual</strong> del padre de la habitación (sentarse en la cama, luego al lado, luego en la puerta, etc.). Es crucial reforzar los logros con elogios y recompensas visuales, como una tabla de estrellas. La tabla debe ser diseñada con el niño, comenzar con un objetivo alcanzable y ser aplicada de forma consistente.</p>
    `,
    summary: 'Este módulo se centra en las estrategias prácticas de intervención. Detalla los componentes de una buena higiene del sueño, desde horarios consistentes hasta la creación de un ambiente propicio. También describe técnicas de manejo conductual como la retirada gradual de los padres y el uso de sistemas de recompensa.',
    questions: [
      {
        text: '¿Cuál es el mecanismo fisiológico por el cual se recomienda evitar las pantallas antes de dormir?',
        options: ['El contenido de los programas es demasiado estimulante para el cerebro.', 'La luz azul emitida por las pantallas suprime la producción de melatonina.', 'El sonido de los dispositivos interfiere con las ondas cerebrales del sueño.', 'La postura al usar los dispositivos causa incomodidad física.'],
        correctOption: 1,
      },
      {
        text: 'Al implementar una tabla de estrellas para reforzar hábitos de sueño, ¿cuál de los siguientes es un principio CLAVE para su éxito?',
        options: ['Los premios deben ser grandes y costosos para asegurar la motivación.', 'La tabla debe ser diseñada exclusivamente por los padres para mantener la autoridad.', 'El primer objetivo debe ser que el niño duerma toda la noche solo desde el primer día.', 'El plan debe ser diseñado con el niño y comenzar con un paso inicial fácilmente alcanzable.'],
        correctOption: 3,
      },
      {
        text: 'La estrategia de "retirada gradual" está específicamente diseñada para abordar el problema de:',
        options: ['Despertares nocturnos frecuentes por hambre.', 'Niños que necesitan la presencia de un padre para poder iniciar el sueño.', 'Pesadillas recurrentes con una temática específica.', 'Ronquidos y pausas respiratorias durante el sueño.'],
        correctOption: 1,
      },
       {
        text: 'Si se necesita una luz nocturna en la habitación del niño, ¿qué color de luz es preferible para no interferir con la producción de melatonina?',
        options: ['Luz blanca brillante', 'Luz azul', 'Luz verde', 'Luz roja'],
        correctOption: 3,
      },
      {
        text: '¿Cuánto tiempo antes de dormir se recomienda suspender el uso de pantallas?',
        options: ['15 minutos', '30 minutos', 'Al menos 1 hora', 'No hay un tiempo específico, solo importa el contenido.'],
        correctOption: 2,
      },
    ],
  },
  {
    title: 'Módulo 5: Farmacología y Recursos Adicionales',
    content: `
      <h3 class="text-xl font-semibold text-slate-700 mb-3">Medicación: El Rol de la Melatonina</h3>
      <p class="mb-4">La mayoría de los niños responden bien al manejo conductual, pero una minoría puede requerir medicación. La <strong>melatonina</strong> es la más prescrita. Es una hormona natural que regula los ciclos de sueño-vigilia. Su principal beneficio es ayudar a los niños a sentirse más somnolientos a la hora de acostarse, adelantando el inicio del sueño (en promedio, 45 minutos en un estudio), aunque no necesariamente aumenta la duración total del sueño de forma significativa.</p>
      <p class="mb-4">La prescripción de melatonina debe ser parte de un plan integral que incluya una buena higiene del sueño. Se administra generalmente media hora antes de la hora de acostarse deseada. Su acción ocurre mientras los niveles en sangre están aumentando; una vez que alcanzan el máximo, pierde eficacia.</p>
      <p class="font-semibold text-slate-600 mb-2">Pérdida de eficacia:</p>
      <p class="mb-4">Si la melatonina pierde efectividad, esto puede deberse a un aumento de los niveles basales. La recomendación es suspender el medicamento durante 5 días (periodo de "washout") y luego reintroducirlo a una dosis más baja.</p>
      <h3 class="text-xl font-semibold text-slate-700 mb-3">Recursos para Padres</h3>
      <p class="mb-4">Es útil conocer y recomendar recursos confiables para los padres. El artículo menciona varias organizaciones internacionales, como Contact a Family, The Lullaby Trust, y Raising Children Network, que ofrecen guías y folletos informativos sobre el sueño infantil.</p>
    `,
    summary: 'El último módulo aborda el uso de medicación, centrándose en la melatonina: su mecanismo, beneficios, y manejo práctico, incluyendo qué hacer si pierde eficacia. Se enfatiza que la farmacoterapia debe complementar, y no reemplazar, las intervenciones conductuales. Finalmente, se mencionan recursos de apoyo para las familias.',
    questions: [
      {
        text: '¿Cuál es el efecto principal de la melatonina en la arquitectura del sueño según la evidencia citada en el texto?',
        options: ['Aumenta drásticamente el tiempo total de sueño en más de 2 horas.', 'Reduce la latencia de inicio del sueño pero no aumenta significativamente el tiempo total de sueño.', 'Elimina por completo los despertares nocturnos fisiológicos.', 'Aumenta la proporción de sueño REM sobre el sueño no-REM.'],
        correctOption: 1,
      },
      {
        text: 'Un padre le informa que la melatonina que le recetó a su hijo "ha dejado de funcionar" después de varios meses de uso. ¿Cuál es la estrategia de manejo más apropiada según el artículo?',
        options: ['Doblar la dosis actual para superar la tolerancia.', 'Suspender el fármaco por 5 días y luego reintroducirlo a una dosis más baja.', 'Cambiar inmediatamente a un hipnótico más potente.', 'Añadir un segundo medicamento para potenciar el efecto.'],
        correctOption: 1,
      },
      {
        text: 'La prescripción de melatonina en niños debe ser considerada como:',
        options: ['La primera y más sencilla solución para cualquier problema de sueño.', 'Un tratamiento independiente de los hábitos y rutinas del niño.', 'Un complemento a un plan integral que incluye una buena higiene del sueño.', 'Una medicación que debe mantenerse de por vida una vez iniciada.'],
        correctOption: 2,
      },
      {
        text: '¿Cuándo se debe administrar generalmente la melatonina para optimizar su efecto?',
        options: ['Justo al momento de acostarse', '2 horas antes de acostarse', 'Media hora antes de la hora de acostarse deseada', 'Con el desayuno por la mañana'],
        correctOption: 2,
      },
      {
        text: 'El mecanismo de acción inductor del sueño de la melatonina es más eficaz cuando:',
        options: ['Sus niveles en sangre han alcanzado el pico máximo y se mantienen estables.', 'Sus niveles en sangre están aumentando.', 'Sus niveles en sangre están disminuyendo.', 'Se combina con un vaso de leche caliente.'],
        correctOption: 1,
      },
    ],
  },
];