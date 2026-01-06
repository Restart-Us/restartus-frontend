import axios from 'axios'

export const instance = axios.create({
  baseURL: process.env.BREVO_API_URL,
  headers: {
    'api-key': process.env.BREVO_API_KEY,
    'Content-Type': 'application/json'
  }
})
