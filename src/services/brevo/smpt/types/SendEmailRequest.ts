export type SendEmailRequest = {
  sender: {
    name?: string
    email: string
  }
  to: {
    email: string
    name?: string
  }[]
  htmlContent: string
  textContent?: string
  subject: string
}
