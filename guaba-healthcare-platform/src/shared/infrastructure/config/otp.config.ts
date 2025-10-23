import { registerAs } from '@nestjs/config';

export const otpConfig = registerAs('otp', () => ({
  testingMode: process.env.OTP_TESTING_MODE === 'true',
  defaultProvider: process.env.OTP_DEFAULT_PROVIDER || 'twilio',
  
  twilio: {
    accountSid: process.env.TWILIO_ACCOUNT_SID,
    authToken: process.env.TWILIO_AUTH_TOKEN,
    verifyServiceId: process.env.TWILIO_VERIFY_SERVICE_ID,
  },
  
  sinch: {
    baseUrl: process.env.SINCH_BASE_URL,
    username: process.env.SINCH_USERNAME,
    password: process.env.SINCH_PASSWORD,
  },
  
  connectSaudi: {
    apiUrl: process.env.CONNECTSAUDI_API_URL,
    user: process.env.CONNECTSAUDI_USER,
    password: process.env.CONNECTSAUDI_PASSWORD,
    senderId: process.env.CONNECTSAUDI_SENDER_ID,
  },
}));

