import { query } from '../db/pool.js'

function mapClient(row) {
  return {
    id: row.id,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    acceptedAt: row.accepted_at,
    status: row.status,
    module: row.module,
    phase: row.current_phase,
    client: {
      businessName: row.business_name,
      contactName: row.contact_name,
      email: row.email,
      city: row.city,
    },
    form: row.phase_a_form || {},
    phases: {
      phaseA: {
        status: row.phase_a_status || 'pending',
        completedAt: row.phase_a_completed_at,
        system: row.phase_a_system || {},
      },
      phaseB: {
        status: row.phase_b_status || 'pending',
        startedAt: row.phase_b_started_at,
        completedAt: row.phase_b_completed_at,
        production: row.phase_b_production || {},
      },
    },
  }
}

const clientSelect = `
  select
    c.*,
    pa.status as phase_a_status,
    pa.form_data as phase_a_form,
    pa.generated_system as phase_a_system,
    pa.completed_at as phase_a_completed_at,
    pb.status as phase_b_status,
    pb.started_at as phase_b_started_at,
    pb.completed_at as phase_b_completed_at,
    pb.production_data as phase_b_production
  from clients c
  left join client_phase_records pa on pa.client_id = c.id and pa.phase = 'phase-a'
  left join client_phase_records pb on pb.client_id = c.id and pb.phase = 'phase-b'
`

export async function listClients({ module } = {}) {
  const params = []
  let where = ''

  if (module) {
    params.push(module)
    where = 'where c.module = $1'
  }

  const result = await query(`${clientSelect} ${where} order by c.created_at desc`, params)
  return result.rows.map(mapClient)
}

export async function getClient(clientId) {
  const result = await query(`${clientSelect} where c.id = $1`, [clientId])
  return result.rows[0] ? mapClient(result.rows[0]) : null
}

export async function createClientFromDiagnostic({ form, system }) {
  const result = await query(
    `
      with inserted_client as (
        insert into clients (business_name, contact_name, email, city)
        values ($1, $2, $3, $4)
        returning id
      ),
      phase_a as (
        insert into client_phase_records (
          client_id,
          phase,
          status,
          form_data,
          generated_system,
          completed_at
        )
        select id, 'phase-a', 'completed', $5::jsonb, $6::jsonb, now()
        from inserted_client
      ),
      phase_b as (
        insert into client_phase_records (client_id, phase, status)
        select id, 'phase-b', 'pending'
        from inserted_client
      )
      select id from inserted_client;
    `,
    [
      form.nombre,
      form.cNombre,
      form.cEmail,
      form.ciudad,
      JSON.stringify(form),
      JSON.stringify(system),
    ],
  )

  return getClient(result.rows[0].id)
}

export async function acceptClient(clientId) {
  await query(
    `
      update clients
      set
        status = 'accepted',
        module = 'operacion',
        current_phase = 'phase-b',
        accepted_at = now(),
        updated_at = now()
      where id = $1;
    `,
    [clientId],
  )

  await query(
    `
      update client_phase_records
      set status = 'active', started_at = coalesce(started_at, now()), updated_at = now()
      where client_id = $1 and phase = 'phase-b';
    `,
    [clientId],
  )

  return getClient(clientId)
}
