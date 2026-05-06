import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AuthRequest } from './AuthRequest';

export function authenticateToken (req: Request, res: Response, next: NextFunction) {
    const authHeader = req.get('authorization');
    //console.log(authHeader);
    const token = authHeader && authHeader.split(' ')[1];

    if(!token){
        res.status(401).json({
            message: 'Unauthorized. No token provided.'
        });
        return; 
    }

    const secret = process.env.JWT_SECRET;
    if(!secret){
        throw new Error('JWT_SECRET is missing from .evn');
    }

    try {
        const decoded = jwt.verify(token, secret);
        const authReq = req as AuthRequest; 
        authReq.user = decoded; 
        next();
    } catch (error) {
        res.status(403).json({
            message: 'Forbidden - Invalid or expired token',
        });
        return; 
    }
}