import jwt from 'jsonwebtoken';
import { Request } from 'express';

import { UserPayload } from '../../Shared/UserPayload';
export interface AuthRequest extends Request {
    user?: UserPayload | string | jwt.JwtPayload
}