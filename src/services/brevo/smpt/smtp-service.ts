import type { SendEmailRequest } from './types'

export function createSmtpService() {
  const endpoint = 'smtp'

  const sendEmail = async (emailData: SendEmailRequest) => {
    try {
      const response = await fetch('/api/sendEmail', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(emailData)
      })

      if (!response.ok) {
        throw new Error('Erro ao enviar o e-mail')
      }

      const data = await response.json()
      console.log('Email enviado com sucesso:', data)
    } catch (error: any) {
      console.error(error?.message)
    }
  }

  return {
    sendEmail
  }
}
