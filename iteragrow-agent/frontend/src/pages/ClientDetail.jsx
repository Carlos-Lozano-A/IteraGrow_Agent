import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import InternalShell from '../components/layout/InternalShell'
import { acceptClient, getClientById } from '../services/clientRepository'

const tabs = [
  ['form', 'Formulario'],
  ['diag', 'Diagnostico'],
  ['prompt', 'Prompt Maestro'],
  ['proposal', 'Propuesta'],
  ['funnel', 'Embudo'],
  ['landing', 'Landing'],
  ['kpis', 'KPIs'],
]

export default function ClientDetail() {
  const { clientId } = useParams()
  const [activeTab, setActiveTab] = useState('form')
  const [client, setClient] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    getClientById(clientId)
      .then(setClient)
      .finally(() => setLoading(false))
  }, [clientId])

  if (loading) {
    return (
      <InternalShell kicker="ITERAGROW · CLIENTE" title="Cargando cliente" subtitle="Consultando informacion">
        <div className="ig-block">Cargando...</div>
      </InternalShell>
    )
  }

  if (!client) {
    return (
      <InternalShell kicker="ITERAGROW · CLIENTE" title="Cliente no encontrado" subtitle="El registro no existe">
        <div className="ig-block">
          <Link to="/seguimiento" className="ig-btn">Volver a seguimiento</Link>
        </div>
      </InternalShell>
    )
  }

  const form = client.form
  const system = client.phases.phaseA.system
  const isAccepted = client.module === 'operacion'

  const handleAcceptClient = () => {
    acceptClient(client.id).then(setClient)
  }

  return (
    <InternalShell
      kicker="ITERAGROW · CLIENTE"
      title={client.client.businessName}
      subtitle={`${client.client.contactName} · ${client.client.email}`}
    >
      <div className="ig-toolbar">
        <Link to={isAccepted ? '/operacion' : '/seguimiento'} className="ig-btn-secondary">← Volver</Link>
        {!isAccepted && (
          <button className="ig-btn" onClick={handleAcceptClient}>Cliente acepto trabajar → Operacion</button>
        )}
      </div>

      <div className="ig-client-card">
        <div>
          <span>Ciudad</span>
          <strong>{client.client.city || '-'}</strong>
          <small>Registrado: {new Date(client.createdAt).toLocaleString()}</small>
        </div>
        <div>
          <span>Modulo actual</span>
          <strong>{isAccepted ? 'Operacion' : 'Seguimiento'}</strong>
          <small>{isAccepted ? 'Cliente aceptado' : 'Pendiente de aceptacion'}</small>
        </div>
      </div>

      <div className="ig-panel">
        <div className="ig-tabs">
          {tabs.map(([key, label]) => (
            <button className={`ig-tab ${activeTab === key ? 'on' : ''}`} key={key} onClick={() => setActiveTab(key)}>
              {label}
            </button>
          ))}
        </div>

        {activeTab === 'form' && <FormTab form={form} />}
        {activeTab === 'diag' && <DiagnosticTab diagnostic={system.diagnostico} />}
        {activeTab === 'prompt' && <Section tone="purple" title="Prompt Maestro"><pre>{system.promptMaestro}</pre></Section>}
        {activeTab === 'proposal' && <ProposalTab proposal={system.propuesta} />}
        {activeTab === 'funnel' && <FunnelTab funnel={system.embudo} />}
        {activeTab === 'landing' && <LandingTab landing={system.landingCopy} />}
        {activeTab === 'kpis' && <KpisTab kpis={system.kpis} />}
      </div>
    </InternalShell>
  )
}

function FormTab({ form }) {
  const rows = [
    ['Negocio', form.nombre],
    ['Descripcion', form.desc],
    ['Ciudad', form.ciudad],
    ['Redes', form.redes],
    ['Productos', form.productos],
    ['Producto estrella', form.estrella],
    ['Ticket promedio', form.ticket],
    ['Cliente ideal', form.clienteIdeal],
    ['Dolor', form.dolor],
    ['Competidores', form.competidores],
    ['Objetivo', form.objetivo],
    ['Presupuesto', form.presupuesto],
    ['Web', form.web],
    ['WhatsApp', form.wa],
    ['Pixel', form.pixel],
    ['Ads Manager', form.ads],
  ]

  return (
    <Section title="Informacion diligenciada por el cliente">
      <div className="ig-info-grid">
        {rows.map(([label, value]) => (
          <div className="ig-info-item" key={label}>
            <span>{label}</span>
            <strong>{value || '-'}</strong>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Section({ title, tone = 'green', children }) {
  return (
    <section className={`ig-section ${tone}`}>
      <h3>{title}</h3>
      {children}
    </section>
  )
}

function DiagnosticTab({ diagnostic }) {
  return (
    <Section title="Diagnostico del negocio">
      <p className="ig-body-text">{diagnostic?.resumen}</p>
      <h4>OPORTUNIDADES</h4>
      <TagList items={diagnostic?.oportunidades} tone="good" />
      <h4 className="risk">BRECHAS A RESOLVER</h4>
      <TagList items={diagnostic?.riesgos} tone="risk" />
    </Section>
  )
}

function ProposalTab({ proposal }) {
  return (
    <Section title="Propuesta de valor personalizada">
      <p className="ig-quote">"{proposal?.gancho}"</p>
      <p className="ig-muted">Plan recomendado: <span className="ig-plan">{proposal?.planRecomendado}</span></p>
      <p className="ig-muted">{proposal?.justificacion}</p>
      {(proposal?.diferenciadores || []).map((item) => <div className="ig-line-item" key={item}>→ {item}</div>)}
    </Section>
  )
}

function FunnelTab({ funnel }) {
  return (
    <Section title="Modelo de embudo recomendado">
      <p className="ig-quote">{funnel?.modelo}</p>
      <p className="ig-muted">Mensaje clave: "{funnel?.mensajeClave}"</p>
      {(funnel?.etapas || []).map((stage, index) => (
        <div className="ig-funnel-row" key={`${stage.nombre}-${index}`}>
          <span>{index + 1}</span>
          <strong>{stage.nombre}</strong>
          <small>{stage.herramienta}</small>
          <em>{stage.kpi}</em>
        </div>
      ))}
      <h4>CANALES PRIMARIOS</h4>
      <TagList items={funnel?.canalesPrimarios} tone="good" />
    </Section>
  )
}

function LandingTab({ landing }) {
  return (
    <Section title="Copy base para la landing page" tone="amber">
      <CopyBlock label="HEADLINE" value={`"${landing?.headline}"`} strong />
      <CopyBlock label="SUBHEADLINE" value={landing?.subheadline} />
      <CopyBlock label="DOLOR" value={landing?.dolor} />
      <CopyBlock label="SOLUCION" value={landing?.solucion} />
      <div><span className="ig-copy-label">CTA</span><br /><span className="ig-cta-chip">{landing?.cta}</span></div>
    </Section>
  )
}

function KpisTab({ kpis }) {
  const entries = [
    ['ROAS meta', kpis?.roasMeta],
    ['CPL meta', kpis?.cplMeta],
    ['Leads mes 1', kpis?.leadsMes1],
    ['Clientes mes 1', kpis?.clientesMes1],
    ['Pauta recomendada', kpis?.presupuestoRecomendado],
    ['Tiempo resultados', kpis?.tiempoResultados],
  ]
  return (
    <Section title="KPIs objetivo - mes 1">
      <div className="ig-kpi-grid">
        {entries.map(([label, value]) => (
          <div className="ig-kpi-card" key={label}>
            <span>{label}</span>
            <strong>{value || '-'}</strong>
          </div>
        ))}
      </div>
    </Section>
  )
}

function CopyBlock({ label, value, strong }) {
  return (
    <div className="ig-copy-block">
      <span className="ig-copy-label">{label}</span>
      {strong ? <strong>{value}</strong> : <p>{value}</p>}
    </div>
  )
}

function TagList({ items = [], tone }) {
  return (
    <div className="ig-tags">
      {items.map((item) => <span className={`ig-tag ${tone}`} key={item}>{item}</span>)}
    </div>
  )
}
