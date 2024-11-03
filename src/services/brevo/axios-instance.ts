import axios from 'axios'

const instance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BREVO_API_URL,
  headers: {
    'api-key': process.env.NEXT_PUBLIC_BREVO_API_KEY
  }
})

export default instance
