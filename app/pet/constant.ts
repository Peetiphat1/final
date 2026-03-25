import { group } from "console"
import z from "zod"

export const URL = 'http://localhost:4000/pets'

export type PetType = {
    id: string
    group?: string
    gender?: string
    age?: number
}

export const petSchema = z.object({
    group: z.string().min(3,"minimum 3 characters"),
    gender: z.enum(["male", "female"]),
    age: z.number().min(1).max(20,"Too big:expected to be <= 20"),
    
})