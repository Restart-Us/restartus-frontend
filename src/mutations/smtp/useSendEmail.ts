import { createSmtpService } from '@/services/brevo/smpt/smtp-service'
import { SendEmailRequest } from '@/services/brevo/smpt/types'
import { useMutation, UseMutationOptions } from '@tanstack/react-query'

export function useSendEmail(options?: UseMutationOptions<any, any, SendEmailRequest>) {
  const mutationKey = ['users', 'create']

  const mutationFn = async (variables: SendEmailRequest) =>
    await createSmtpService().sendEmail(variables)

  return useMutation({
    mutationKey,
    mutationFn,
    ...options
  })
}
