export interface User {
    id: number
    name: string
    email: string
    role: "admin" | "user" | "guest"
    profUrl: string
}

export interface UserSignupType{
    id?: number
    name?: string
    email: string
}
