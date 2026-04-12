import type { UserPayload } from "@Shared/UserPayload";

export type AuthContextType = {
    user: UserPayload | null; 
    setUser: React.Dispatch<React.SetStateAction<UserPayload|null>>; 
}