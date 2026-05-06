import { useMemo, useState } from 'react'
import { useStore } from '../../app/store'
import { generateIteraGrowSystem } from '../../services/aiService'
import { saveClientRecord } from '../../services/clientRepository'

const initialForm = {
  nombre: '',
  desc: '',
  ciudad: '',
  tiempo: '',
  redes: '',
  productos: '',
  estrella: '',
  ticket: '',
  recurrencia: '',
  dif: '',
  clienteIdeal: '',
  dolor: '',
  factores: '',
  captacion: '',
  competidores: '',
  diferencia: '',
  pubComp: '',
  metaClientes: '',
  presupuesto: '',
  objetivo: '',
  expAnterior: '',
  web: '',
  wa: '',
  pixel: 'No lo sé',
  ads: 'No',
  extra: '',
  cNombre: '',
  cEmail: '',
}

const loadingMessages = [
  'Analizando el negocio...',
  'Identificando oportunidades...',
  'Construyendo el Prompt Maestro...',
  'Diseñando el embudo...',
  'Generando copy para la landing...',
  'Calculando KPIs objetivo...',
  'Redactando el email al cliente...',
]

const tabs = [
  ['diag', 'Diagnóstico'],
  ['prompt', 'Prompt Maestro'],
  ['prop', 'Propuesta'],
  ['embudo', 'Embudo'],
  ['landing', 'Landing'],
  ['kpis', 'KPIs'],
]

function Field({ label, children }) {
  return (
    <label className="ig-field">
      <span>{label}</span>
      {children}
    </label>
  )
}

function TextInput({ name, form, setForm, ...props }) {
  return (
    <input
      name={name}
      value={form[name]}
      onChange={(event) => setForm((current) => ({ ...current, [name]: event.target.value }))}
      {...props}
    />
  )
}

function TextArea({ name, form, setForm, ...props }) {
  return (
    <textarea
      name={name}
      value={form[name]}
      onChange={(event) => setForm((current) => ({ ...current, [name]: event.target.value }))}
      {...props}
    />
  )
}

function SelectInput({ name, form, setForm, children }) {
  return (
    <select
      name={name}
      value={form[name]}
      onChange={(event) => setForm((current) => ({ ...current, [name]: event.target.value }))}
    >
      {children}
    </select>
  )
}

export default function OnboardingForm({ showInternalResult = false }) {
  const { setClientData, setGeneratedSystem } = useStore()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState(initialForm)
  const [view, setView] = useState('form')
  const [system, setSystem] = useState(null)
  const [activeTab, setActiveTab] = useState('diag')
  const [loadingIndex, setLoadingIndex] = useState(0)
  const [editMode, setEditMode] = useState(false)
  const [emailText, setEmailText] = useState('')
  const [savedRecord, setSavedRecord] = useState(null)

  const title = view === 'loading' ? 'Generando tu sistema...' : view === 'confirm' ? '¡Formulario recibido!' : 'Cuéntanos sobre tu negocio'
  const subtitle =
    view === 'loading'
      ? `Claude está analizando la información de ${form.nombre || 'tu negocio'}`
      : view === 'confirm'
        ? 'El equipo de IteraGrow procesará tu información y te contactará pronto'
        : 'Completa el formulario - tu información es confidencial'

  const mailto = useMemo(() => {
    const subject = encodeURIComponent(`Tu diagnóstico digital - ${form.nombre} · IteraGrow`)
    const body = encodeURIComponent(emailText)
    return `mailto:${encodeURIComponent(form.cEmail)}?subject=${subject}&body=${body}`
  }, [emailText, form.cEmail, form.nombre])

  const goTo = (nextStep) => setStep(nextStep)

  const copyText = async (text) => {
    await navigator.clipboard?.writeText(text)
  }

  const handleGenerate = async () => {
    if (!form.nombre || !form.desc || !form.clienteIdeal || !form.objetivo || !form.cEmail) {
      window.alert('Completa los campos obligatorios (*)')
      return
    }

    setView('loading')
    const interval = window.setInterval(() => {
      setLoadingIndex((current) => (current + 1) % loadingMessages.length)
    }, 900)

    try {
      setClientData(form)
      const generated = await generateIteraGrowSystem(form)
      const record = await saveClientRecord({ form, system: generated })
      setSystem(generated)
      setSavedRecord(record)
      setGeneratedSystem(generated)
      setEmailText(generated.emailCliente || '')
      setView('confirm')
    } finally {
      window.clearInterval(interval)
      setLoadingIndex(0)
    }
  }

  const resetAll = () => {
    setForm(initialForm)
    setStep(0)
    setView('form')
    setSystem(null)
    setEmailText('')
    setSavedRecord(null)
    setEditMode(false)
    setActiveTab('diag')
  }

  const copyAll = () => {
    if (!system) return
    const text = [
      `=== SISTEMA ITERAGROW - ${form.nombre} ===`,
      `Contacto: ${form.cNombre} - ${form.cEmail}`,
      '',
      `DIAGNÓSTICO\n${system.diagnostico?.resumen}`,
      `\nPROMPT MAESTRO\n${system.promptMaestro}`,
      `\nPROPUESTA\n${system.propuesta?.gancho}\nPlan: ${system.propuesta?.planRecomendado}`,
      `\nEMBUDO\n${system.embudo?.modelo}\nMensaje: ${system.embudo?.mensajeClave}`,
      `\nLANDING\nHeadline: ${system.landingCopy?.headline}\nCTA: ${system.landingCopy?.cta}`,
      `\nKPIs\nROAS: ${system.kpis?.roasMeta} | CPL: ${system.kpis?.cplMeta}`,
      `\nEMAIL\n${emailText}`,
    ].join('\n')
    copyText(text)
  }

  return (
    <div className="ig-page">
      <div className="ig-wrap">
        <header className="ig-header">
          <p className="ig-kicker">ITERAGROW · DIAGNÓSTICO DIGITAL</p>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </header>

        {view === 'form' && (
          <>
            <div className="ig-stepbar">
              {Array.from({ length: 6 }, (_, index) => (
                <span
                  className={`ig-step ${index < step ? 'done' : ''} ${index === step ? 'active' : ''}`}
                  key={index}
                />
              ))}
            </div>

            {step === 0 && (
              <section>
                <div className="ig-block">
                  <div className="ig-block-title">Identidad del negocio <em>1 de 6</em></div>
                  <Field label="Nombre del negocio *"><TextInput name="nombre" form={form} setForm={setForm} placeholder="Ej: Restaurante La Leña" /></Field>
                  <Field label="¿A qué se dedica? Descríbelo en 2-3 oraciones *"><TextArea name="desc" form={form} setForm={setForm} rows="3" placeholder="Somos un restaurante de carnes a la parrilla..." /></Field>
                  <div className="ig-two">
                    <Field label="Ciudad *"><TextInput name="ciudad" form={form} setForm={setForm} placeholder="Cali, Colombia" /></Field>
                    <Field label="Tiempo operando"><TextInput name="tiempo" form={form} setForm={setForm} placeholder="3 años" /></Field>
                  </div>
                  <Field label="Redes sociales / sitio web"><TextInput name="redes" form={form} setForm={setForm} placeholder="@negocio / www.sitio.com" /></Field>
                </div>
                <Nav stepText="Paso 1 de 6" onNext={() => goTo(1)} />
              </section>
            )}

            {step === 1 && (
              <section>
                <div className="ig-block">
                  <div className="ig-block-title">Producto y precio <em>2 de 6</em></div>
                  <Field label="Productos o servicios principales *"><TextArea name="productos" form={form} setForm={setForm} rows="3" placeholder={'1. Bandeja La Leña $48.000\n2. Costilla BBQ $65.000'} /></Field>
                  <Field label="Producto o servicio estrella *"><TextInput name="estrella" form={form} setForm={setForm} placeholder="El que más vendes o deja más margen" /></Field>
                  <div className="ig-two">
                    <Field label="Ticket promedio *"><TextInput name="ticket" form={form} setForm={setForm} placeholder="$85.000 por mesa" /></Field>
                    <Field label="¿El cliente vuelve?"><TextInput name="recurrencia" form={form} setForm={setForm} placeholder="Sí, cada 2-3 semanas" /></Field>
                  </div>
                  <Field label="¿Algún diferenciador especial?"><TextArea name="dif" form={form} setForm={setForm} rows="2" placeholder="Parrilla a la vista, música en vivo..." /></Field>
                </div>
                <Nav onBack={() => goTo(0)} onNext={() => goTo(2)} />
              </section>
            )}

            {step === 2 && (
              <section>
                <div className="ig-block">
                  <div className="ig-block-title">Cliente ideal <em>3 de 6</em></div>
                  <Field label="¿Quién es tu cliente ideal? Edad, zona, ingresos... *"><TextArea name="clienteIdeal" form={form} setForm={setForm} rows="3" /></Field>
                  <Field label="¿Qué problema resuelve tu negocio para ese cliente? *"><TextArea name="dolor" form={form} setForm={setForm} rows="2" /></Field>
                  <Field label="¿Qué le importa más al elegirte? *"><TextInput name="factores" form={form} setForm={setForm} placeholder="1) Calidad  2) Ambiente  3) Precio" /></Field>
                  <Field label="¿Cómo llegan hoy tus clientes nuevos?"><TextInput name="captacion" form={form} setForm={setForm} placeholder="Voz a voz, Instagram, Google Maps..." /></Field>
                </div>
                <Nav onBack={() => goTo(1)} onNext={() => goTo(3)} />
              </section>
            )}

            {step === 3 && (
              <section>
                <div className="ig-block">
                  <div className="ig-block-title">Competencia y mercado <em>4 de 6</em></div>
                  <Field label="Competidores principales *"><TextArea name="competidores" form={form} setForm={setForm} rows="2" /></Field>
                  <Field label="¿En qué te diferencias? *"><TextArea name="diferencia" form={form} setForm={setForm} rows="2" /></Field>
                  <Field label="¿Tu competencia hace publicidad digital?"><TextInput name="pubComp" form={form} setForm={setForm} /></Field>
                </div>
                <Nav onBack={() => goTo(2)} onNext={() => goTo(4)} />
              </section>
            )}

            {step === 4 && (
              <section>
                <div className="ig-block">
                  <div className="ig-block-title">Objetivos de crecimiento <em>5 de 6</em></div>
                  <div className="ig-two">
                    <Field label="Clientes nuevos que quieres por mes *"><TextInput name="metaClientes" form={form} setForm={setForm} placeholder="80 clientes nuevos" /></Field>
                    <Field label="Presupuesto mensual en pauta"><TextInput name="presupuesto" form={form} setForm={setForm} placeholder="$500K-$800K COP" /></Field>
                  </div>
                  <Field label="Objetivo principal en 3 meses *"><TextArea name="objetivo" form={form} setForm={setForm} rows="2" /></Field>
                  <Field label="¿Has invertido en publicidad antes? ¿Cómo fue?"><TextArea name="expAnterior" form={form} setForm={setForm} rows="2" /></Field>
                </div>
                <Nav onBack={() => goTo(3)} onNext={() => goTo(5)} />
              </section>
            )}

            {step === 5 && (
              <section>
                <div className="ig-block">
                  <div className="ig-block-title">Activos digitales <em>6 de 6</em></div>
                  <div className="ig-two">
                    <Field label="¿Tienes página web?"><TextInput name="web" form={form} setForm={setForm} placeholder="No / www.sitio.com" /></Field>
                    <Field label="¿WhatsApp Business activo?"><TextInput name="wa" form={form} setForm={setForm} placeholder="Sí - 310 XXX XXXX" /></Field>
                  </div>
                  <div className="ig-two">
                    <Field label="¿Pixel de Meta instalado?"><SelectInput name="pixel" form={form} setForm={setForm}><option>No lo sé</option><option>Sí, instalado</option><option>No</option></SelectInput></Field>
                    <Field label="¿Acceso a Ads Manager?"><SelectInput name="ads" form={form} setForm={setForm}><option>No</option><option>Sí</option><option>No sé</option></SelectInput></Field>
                  </div>
                  <Field label="¿Algo más que quieras contarnos?"><TextArea name="extra" form={form} setForm={setForm} rows="2" /></Field>
                </div>
                <div className="ig-contact-box">
                  <p>Datos de contacto</p>
                  <span>El equipo de IteraGrow te enviará tu diagnóstico personalizado</span>
                  <div className="ig-two">
                    <Field label="Nombre *"><TextInput name="cNombre" form={form} setForm={setForm} placeholder="Carlos Martínez" /></Field>
                    <Field label="Email *"><TextInput name="cEmail" form={form} setForm={setForm} placeholder="carlos@restaurante.com" /></Field>
                  </div>
                </div>
                <Nav onBack={() => goTo(4)} onNext={handleGenerate} nextLabel="Enviar formulario →" />
              </section>
            )}
          </>
        )}

        {view === 'loading' && (
          <div className="ig-loading">
            <div className="ig-spinner" />
            <p>{loadingMessages[loadingIndex]}</p>
            <span>Claude está construyendo el sistema personalizado</span>
          </div>
        )}

        {view === 'confirm' && system && (
          <>
            <div className="ig-confirm">
              <div className="ig-check">✓</div>
              <p>¡Formulario recibido!</p>
              <span>Tu información fue enviada al equipo de IteraGrow. Recibirás tu diagnóstico y sistema personalizado muy pronto en tu correo.</span>
              {showInternalResult && savedRecord && (
                <div className="ig-actions ig-centered-actions">
                  <a className="ig-btn-secondary" href={`/clientes/${savedRecord.id}`}>Ver registro interno</a>
                </div>
              )}
            </div>
            {showInternalResult && (
              <ResultsPanel
                system={system}
                form={form}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                emailText={emailText}
                setEmailText={setEmailText}
                editMode={editMode}
                setEditMode={setEditMode}
                mailto={mailto}
                copyText={copyText}
                copyAll={copyAll}
                resetAll={resetAll}
              />
            )}
          </>
        )}
      </div>
    </div>
  )
}

function Nav({ stepText, onBack, onNext, nextLabel = 'Continuar →' }) {
  return (
    <div className="ig-nav">
      {onBack ? <button className="ig-btn-secondary" onClick={onBack}>← Atrás</button> : <span className="ig-progress-text">{stepText}</span>}
      <button className="ig-btn" onClick={onNext}>{nextLabel}</button>
    </div>
  )
}

function ResultsPanel({ system, form, activeTab, setActiveTab, emailText, setEmailText, editMode, setEditMode, mailto, copyText, copyAll, resetAll }) {
  return (
    <div className="ig-results">
      <div className="ig-panel-head">
        <div>
          <p>Panel IteraGrow - sistema generado</p>
          <span>Diagnóstico · Prompt Maestro · Propuesta · Embudo · Landing · KPIs</span>
        </div>
        <em>{system.diagnostico?.nicho || '-'}</em>
      </div>

      <div className="ig-client-card">
        <div>
          <span>Negocio</span>
          <strong>{form.nombre || '-'}</strong>
          <small>{form.ciudad || '-'}</small>
        </div>
        <div>
          <span>Contacto del cliente</span>
          <strong>{form.cNombre || '-'}</strong>
          <small>{form.cEmail || '-'}</small>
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

        {activeTab === 'diag' && <DiagnosticTab diagnostic={system.diagnostico} />}
        {activeTab === 'prompt' && <Section tone="purple" title="Prompt Maestro del cliente"><pre>{system.promptMaestro}</pre></Section>}
        {activeTab === 'prop' && <ProposalTab proposal={system.propuesta} />}
        {activeTab === 'embudo' && <FunnelTab funnel={system.embudo} />}
        {activeTab === 'landing' && <LandingTab landing={system.landingCopy} />}
        {activeTab === 'kpis' && <KpisTab kpis={system.kpis} />}
      </div>

      <div className="ig-send-card">
        <h2>Enviar al cliente</h2>
        <p>Revisa el email generado, edítalo si lo necesitas y envíalo cuando esté listo.</p>
        <div className="ig-email-row">
          <span>Para: <strong>{form.cNombre} &lt;{form.cEmail}&gt;</strong></span>
          <div>
            <button className="ig-link-btn" onClick={() => setEditMode((current) => !current)}>{editMode ? 'Vista previa' : 'Editar email'}</button>
            <button className="ig-link-btn" onClick={() => copyText(emailText)}>Copiar</button>
          </div>
        </div>
        {editMode ? <textarea className="ig-email-edit" value={emailText} onChange={(event) => setEmailText(event.target.value)} /> : <div className="ig-email-preview">{emailText}</div>}
        <div className="ig-actions">
          <a className="ig-btn" href={mailto}>Abrir en correo →</a>
          <button className="ig-btn-secondary" onClick={copyAll}>Copiar sistema completo</button>
          <button className="ig-btn-secondary" onClick={resetAll}>Nuevo cliente</button>
        </div>
      </div>
    </div>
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
    <Section title="Diagnóstico del negocio">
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
      <CopyBlock label="SOLUCIÓN" value={landing?.solucion} />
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
