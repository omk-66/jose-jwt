import { createMiddleware } from 'hono/factory'
import { jwtVerify } from 'jose'
import type { Context, Next } from 'hono'
import type { Variables } from '../types'

const secret = new TextEncoder().encode('your-256-bit-secret')

// ✅ Pass Variables to both Context and Middleware
export const withAuth = createMiddleware<{ Variables: Variables }>(
  async (c: Context<{ Variables: Variables }>, next: Next) => {
    try {
      const authHeader = c.req.header('Authorization')

      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return c.json({ message: 'Missing or invalid Authorization header' }, 401)
      }

      const token = authHeader.split(' ')[1]
      const { payload } = await jwtVerify(token, secret)

      c.set('user', payload as Variables['user']) 
      await next()
    } catch (err: any) {
      if (err.code === 'ERR_JWT_EXPIRED') {
        return c.json({ message: 'Token expired' }, 401)
      }
      return c.json({ message: 'Invalid token' }, 401)
    }
  }
)
