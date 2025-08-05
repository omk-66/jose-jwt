import { SignJWT, jwtVerify } from 'jose'

const secret = new TextEncoder().encode('your-256-bit-secret')
export type PayLoadType = {
    email : string,
}
// Generate Access Token (1 day)
export async function generateAccessToken(payload : PayLoadType) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('1d')
    .sign(secret)
}

// Generate Refresh Token (30 days)
export async function generateRefreshToken(payload : PayLoadType) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('30d')
    .sign(secret)
}

// Verify JWT and Check Expiration
export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, secret)
    return { valid: true, expired: false, payload }
  } catch (err: any) {
    if (err.code === 'ERR_JWT_EXPIRED') {
      return { valid: false, expired: true, payload: null }
    }
    return { valid: false, expired: false, payload: null }
  }
}
