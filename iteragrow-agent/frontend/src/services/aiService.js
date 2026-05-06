import { apiRequest } from './apiClient'

export async function generateDiagnostic(data) {
  return generateIteraGrowSystem(data)
}

export async function generateIteraGrowSystem(data) {
  try {
    const payload = await apiRequest('/api/diagnostic', {
      method: 'POST',
      body: JSON.stringify({ form: data }),
    })

    return payload.system || payload
  } catch (error) {
    console.warn('Using local diagnostic fallback:', error.message)
    return buildFallbackSystem(data)
  }
}

export function buildFallbackSystem(data) {
  const name = data.nombre || 'tu negocio'
  const city = data.ciudad || 'tu ciudad'
  const differentiator = data.dif || data.diferencia || 'tu diferenciador principal'

  return {
    diagnostico: {
      resumen: `${name} tiene una oportunidad clara de crecimiento mediante publicidad digital segmentada en ${city}. La información proporcionada muestra que existe demanda potencial, pero falta un sistema medible para capturar, responder y convertir prospectos.`,
      oportunidades: [
        'Publicidad segmentada por zona e intención de compra',
        'Landing page dedicada con captura simple',
        'Seguimiento por WhatsApp con respuesta rápida',
      ],
      riesgos: [
        'Sin tracking completo es difícil medir conversiones reales',
        'Sin embudo definido se pierden leads antes de comprar',
      ],
      nicho: 'Servicio local',
    },
    promptMaestro: `PROMPT MAESTRO - ${name}

Negocio: ${name}
Ciudad: ${city}
Descripción: ${data.desc}

Producto estrella: ${data.estrella}
Ticket promedio: ${data.ticket}

Cliente ideal: ${data.clienteIdeal}
Dolor principal: ${data.dolor}
Factores de decisión: ${data.factores}

Diferenciador: ${differentiator}
Competidores: ${data.competidores}

Objetivo a 3 meses: ${data.objetivo}
Presupuesto de pauta: ${data.presupuesto}

Activos digitales:
- Web: ${data.web}
- WhatsApp: ${data.wa}
- Pixel Meta: ${data.pixel}
- Ads Manager: ${data.ads}`,
    propuesta: {
      gancho: `Construimos para ${name} un sistema de adquisición de clientes medible: del primer clic a la conversación por WhatsApp y la venta.`,
      diferenciadores: [
        'Sistema completo, no piezas sueltas',
        'Campañas conectadas a una landing y WhatsApp',
        'KPIs claros para optimizar inversión',
      ],
      planRecomendado: 'SCALE',
      justificacion: 'Es el mejor punto de partida para validar adquisición digital antes de escalar presupuesto.',
    },
    embudo: {
      modelo: 'Captación directa con WhatsApp',
      etapas: [
        { nombre: 'Atracción', accion: 'Anuncios segmentados', herramienta: 'Meta Ads', kpi: 'CTR > 2%' },
        { nombre: 'Captura', accion: 'Landing con formulario corto', herramienta: 'Vite/React', kpi: 'Conversión > 20%' },
        { nombre: 'Contacto', accion: 'Respuesta por WhatsApp', herramienta: 'WhatsApp Business', kpi: 'Respuesta > 60%' },
        { nombre: 'Conversión', accion: 'Seguimiento comercial', herramienta: 'CRM simple', kpi: 'Cierre > 20%' },
      ],
      canalesPrimarios: ['Meta Ads', 'WhatsApp Business'],
      mensajeClave: `Descubre por qué ${name} es una mejor opción en ${city}.`,
    },
    landingCopy: {
      headline: `${name}: una mejor opción en ${city}`,
      subheadline: differentiator,
      dolor: `Elegir una opción confiable en ${city} puede ser difícil cuando todo parece igual.`,
      solucion: `${name} resuelve esa decisión con una propuesta clara, atención directa y una experiencia enfocada en lo que el cliente realmente valora.`,
      beneficios: [data.estrella || 'Producto principal destacado', 'Atención directa', 'Proceso simple de reserva o contacto'],
      cta: 'Quiero más información',
    },
    kpis: {
      roasMeta: '3.0x',
      cplMeta: '$8.000',
      leadsMes1: '60-80',
      clientesMes1: '18-25',
      presupuestoRecomendado: data.presupuesto || '$400K-$600K COP',
      tiempoResultados: '2-3 semanas',
    },
    emailCliente: `Hola ${data.cNombre || ''},

Gracias por completar el formulario de diagnóstico de IteraGrow. Revisamos la información de ${name} y encontramos una oportunidad clara para ordenar la adquisición digital de clientes.

Oportunidad principal:
Existe una audiencia en ${city} que puede conectar con tu propuesta, pero necesitas un sistema que una pauta, landing, WhatsApp y medición.

Diferenciador:
${differentiator}

Objetivo identificado:
${data.objetivo}

Siguiente paso:
Agendar una llamada de 30 minutos para revisar el sistema recomendado y definir el plan de implementación.

Saludos,
Equipo IteraGrow`,
  }
}
