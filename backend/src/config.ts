import 'dotenv/config'; import {PrismaClient} from '@prisma/client';
export const env={port:Number(process.env.PORT||5000),frontend:process.env.FRONTEND_URL||'http://localhost:5173',jwt:process.env.JWT_SECRET||'',expires:process.env.JWT_EXPIRES_IN||'1d'};
export const prisma=new PrismaClient(); export const configured=Boolean(process.env.DATABASE_URL&&env.jwt);
