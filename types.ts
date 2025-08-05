// types.ts
export interface Variables {
    user: {
        email: string;
        iat?: number;
        exp?: number;
    };
}

export type SignUpRequest = SignInRequest & {
    name: string,
}

export type SignUpResponse = {
    userId: string,
    name: string,
    email: string,
    createdAt: Date,
    updatedAt: Date,
}

export type SignInResponse = {
    email: string,
    token: string,
}

export type SignInRequest = {
    email: string,
    password: string,
}
