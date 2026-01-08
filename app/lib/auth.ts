import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET!;

export type AuthJWTPayload = {
    userId: string;
    userEmail: string;
    iat: number;
    exp: number;
};


export function verifyJWT(token: string) {
    return jwt.verify(token, JWT_SECRET) as { userId: string };
}