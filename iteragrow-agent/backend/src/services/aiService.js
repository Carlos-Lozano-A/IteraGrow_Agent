export async function generateDiagnosticSystem(clientData) {
  return {
    status: 'pending-ai-integration',
    clientData,
    message: 'Backend listo. Conectar aquí el proveedor de IA.',
  }
}
