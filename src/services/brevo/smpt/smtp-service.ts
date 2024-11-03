import instance from '../axios-instance'
import type { SendEmailRequest } from './types'

export function createSmtpService() {
  const endpoint = 'smtp'

  const sendEmail = async (payload: SendEmailRequest) =>
    await instance.post(`${endpoint}/email`, payload)

  return {
    sendEmail
  }
}
