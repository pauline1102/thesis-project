import type { User } from "@Shared/User"

export type AuthContextType = {
    user: User | null; 
    setUser: React.Dispatch<React.SetStateAction<User|null>>; 
}