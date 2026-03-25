"use server"

import { revalidatePath } from "next/cache"
import { petSchema,URL } from "./constant"
import z, { treeifyError } from "zod"
import { error } from "console"
import { redirect } from "next/navigation"


export async function updatePet(prevState:unknown,formData:FormData){
    const id = formData.get("id") as string
    const group = formData.get("group") as string
    const gender = formData.get("gender") as string
    const age = Number(formData.get("age"))

    const data = {
        id,
        group,
        gender,
        age
    }
    console.log(data)

    const result = petSchema.safeParse(data)
    if(!result.success){
        console.log("TreeifyError :", z.treeifyError(result.error).properties)
        return{
            error: z.treeifyError(result.error).properties
        }
    }
    
    try {
        await fetch(`${URL}/${id}`, {
            method : "PATCH",
            body: JSON.stringify(data)
        })
    }
    catch(e){
        console.log("Error" + e)
    }

    redirect("/pet")

}
export async function deletePet(id:string) {
    console.log("ID",id)

    await fetch(`${URL}/${id}`, {
        method: "DELETE"
    })
    
    revalidatePath("/pet")
}
export async function addPet(prevState:unknown,formData:FormData){
    const group = formData.get("group") as string
    const gender = formData.get("gender") as string
    const age = Number(formData.get("age"))

    console.log(group,gender,age)

    const result = petSchema.safeParse({group,gender,age})
    if (!result.success){
        console.log("TreeifyError :", z.treeifyError(result.error).properties)
        return{
            errors: z.treeifyError(result.error).properties
        }
    }
    
    await fetch(URL, {
        method: "POST",
        body: JSON.stringify({group,gender,age})
    })

    revalidatePath("/pet")
}