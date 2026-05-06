import { Router } from 'express'
import { createClientFromDiagnostic } from '../repositories/clientRepository.js'
import { generateDiagnosticSystem } from '../services/aiService.js'

const router = Router()

router.post('/', async (request, response, next) => {
  try {
    const form = request.body.form || request.body
    const shouldPersist = request.body.persist === true
    const system = await generateDiagnosticSystem(form)

    if (shouldPersist) {
      const client = await createClientFromDiagnostic({ form, system })
      response.status(201).json({ system, client })
      return
    }

    response.json({ system })
  } catch (error) {
    next(error)
  }
})

export default router
