import { Hono } from "hono";
import type { SignUpRequest,SignInRequest,SignInResponse, SignUpResponse } from "../types";
import { generateAccessToken, generateRefreshToken, verifyToken } from "../jwtService";
import { getCookie, setCookie } from "hono/cookie";
import type {PayLoadType} from "../jwtService"

export const auth = new Hono();

auth.post("/signup", async (c) => {
    const body = await c.req.json();
    const signUpRequest = body as SignUpRequest;
    // db call
    return c.json({
        userId : "123",
        name : signUpRequest.name,
        email : signUpRequest.email,
        createdAt : new Date(),
        updatedAt : new Date(),
    } as SignUpResponse);
})

auth.post("/signin", async (c) => {
    const body = await c.req.json();
    const signInRequest = body as SignInRequest;
    // db call
    const accessToken = await generateAccessToken({
        email : signInRequest.email,
    });
    const refreshToken = await generateRefreshToken({
        email : signInRequest.email,
    });
    setCookie(c, "refreshToken", refreshToken, {
        httpOnly: true,
        secure: true,
        maxAge: 30 * 24 * 60 * 60,
    });
    return c.json({
        email : signInRequest.email,
        token : accessToken,
    } as SignInResponse);
})

auth.post('/refresh', async (c) => {
    const refreshToken = getCookie(c,'refreshToken')
  
    if (!refreshToken) {
      return c.json({ message: 'No refresh token' }, 401)
    }
  
    const { valid, expired, payload } = await verifyToken(refreshToken)
  
    if (!valid) {
      return c.json({ message: 'Invalid or expired refresh token' }, 401)
    }
  
    const accessToken = await generateAccessToken({ email: payload?.email } as PayLoadType)
  
    return c.json({ token: accessToken })
  })
  