'use client'

import { useActionState, useEffect, useState } from "react"
import { PetType, URL } from "../constant"
import { updatePet } from "../action"
import { set } from "zod"


export default function EditPet({ params }: { params: Promise<{ id: string }> }) {

    const [id, setId] = useState("")
    const [pet, setPet] = useState<PetType>({ id: "" })
    const [state, action] = useActionState(updatePet, {
        error: {
            group: { errors: [] },
            gender: { errors: [] },
            age: { errors: [] },
        }
    })

    

    useEffect(() => {
        const fetchPet = async () => {
            const { id } = (await params)
            setId(id)
            const pet = await (await fetch(`${URL}/${id}`)).json()
            console.log("Pet",pet)
            setPet(pet)
        }
        fetchPet()
    }, [])

    return <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"> 
        <h1 className="text-2xl font-bold">Edit Pet</h1>
        <div>
            <form action={action}><input className="border p-2 my-2" type="text" name="group" defaultValue={pet.group} />
                {(state?.error && <p className="text-red-500">{state.error.group?.errors[0]}</p>)}
                <input className="border p-2 my-2" type="text" name="gender" defaultValue={pet.gender} />
                {(state?.error && <p className="text-red-500">{state.error.gender?.errors[0]}</p>)}
                <input className="border p-2 my-2" type="number" name="age" defaultValue={pet.age} />
                {(state?.error && <p className="text-red-500">{state.error.age?.errors[0]}</p>)}
                <input type="hidden" name="id" value={pet.id} />
                <button className="border p-2 my-2 bg-green-600 text-white" type="submit">Update</button>
            </form>
        </div>
    </div>
}
