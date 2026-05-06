import { Router } from 'express'
import {
  acceptClient,
  createClientFromDiagnostic,
  getClient,
  listClients,
} from '../repositories/clientRepository.js'
import { generateDiagnosticSystem } from '../services/aiService.js'

const router = Router()

router.get('/', async (request, response, next) => {
  try {
    const clients = await listClients({ module: request.query.module })
    response.json({ clients })
  } catch (error) {
    next(error)
  }
})

router.get('/:clientId', async (request, response, next) => {
  try {
    const client = await getClient(request.params.clientId)

    if (!client) {
      response.status(404).json({ error: 'Client not found' })
      return
    }

    response.json({ client })
  } catch (error) {
    next(error)
  }
})

router.post('/', async (request, response, next) => {
  try {
    const form = request.body.form || request.body
    const system = request.body.system || await generateDiagnosticSystem(form)
    const client = await createClientFromDiagnostic({ form, system })
    response.status(201).json({ client })
  } catch (error) {
    next(error)
  }
})

router.patch('/:clientId/accept', async (request, response, next) => {
  try {
    const client = await acceptClient(request.params.clientId)

    if (!client) {
      response.status(404).json({ error: 'Client not found' })
      return
    }

    response.json({ client })
  } catch (error) {
    next(error)
  }
})

export default router
