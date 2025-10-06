import { sendMock } from './adapters/mock.js'
import { sendTwilio } from './adapters/twilio.js'

export async function sendSms({ to, message, provider='mock' }) {
  if (provider === 'twilio') return sendTwilio({ to, message })
  if (provider === 'mock')   return sendMock({ to, message })
  throw new Error('Okänd leverantör: ' + provider)
}
