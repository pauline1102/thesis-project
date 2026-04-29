import{ type UserPayload } from "./UserPayload";

export interface Token extends UserPayload {
    iat: number; 
    exp: number; 
};