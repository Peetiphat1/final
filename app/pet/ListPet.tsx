'use client'

import { useActionState } from "react";
import { PetType } from "./constant";
import { addPet, deletePet } from "./action";
import Link from "next/link";
import Image from 'next/image'

export default function ListPet({ data }:
    { data: PetType[] }) {

    const [state, action, isPending] = useActionState(addPet, {
        errors: {
            group: { errors: [] },
            gender: { errors: [] },
            age: { errors: [] },
        }
    })

    return <div className="flex flex-col justify-center justify-items-center content-center m-0 p-0">
        
        <form action={action} className="mt-10 ml-203 mr-203 mb-2 border flex flex-col gap-2 justify-center justify-items-center p-5 bg-amber-50 rounded-2xl" >
            <h1 className="text-2xl font-bold flex justify-center">Add Pet</h1>
            <div className="flex justify-center">
                <input className="border rounded-2xl p-2 pr-10 bg-gray-50" type="text" minLength={3} name="group" placeholder="group" />
                {(state?.errors && <p className="text-red-600">{state.errors.group?.errors[0]}</p>)}
            </div>
            <div className="flex justify-center">
                <input className="border rounded-2xl p-2 pr-10 flex bg-gray-50" type="text" minLength={3} name="gender" placeholder="gender" />
                {(state?.errors && <p className="text-red-600">{state.errors.gender?.errors[0]}</p>)}
            </div>
            <div className="flex justify-center">
                <input className="border rounded-2xl p-2 pr-10 flex bg-gray-50" type="number" minLength={3} name="age" placeholder="age" />
                {(state?.errors && <p className="text-red-600">{state.errors.age?.errors[0]}</p>)}
            </div>
            <div className="flex align-center justify-space-between gap-15">
                <button className="border p-2 my-2 rounded-2xl ml-5 bg-green-600 text-white font-bold "  disabled={isPending} type="submit">{isPending ? "Adding..." : "Add Pet"} </button>
                <Image className=" rounded-full" src="/pet.jpg" height={50} width={60} alt="pet"  />
            </div>
        </form>

        
    <h1 className="text-2xl font-bold flex justify-center">List Pet</h1>
        <div className="border mt-2 ml-150 mr-150 p-5 flex flex-col bg-amber-50 rounded-2xl">
           {data.map((item,index) =>  <div className="border p-2 m-2 rounded-2xl flex  justify-center bg-blue-50" key={index}>
                {item.id} : {item.group} : {item.gender} : {item.age} 
                <button className="border px-2 m-2" onClick={()=> deletePet(item.id)}>
                    X
                </button>
                <Link className="border px-2 m-2" href={`/pet/${item.id}`}>Edit</Link>
            </div>)}
        </div>
        <footer className="text-xl font-bold flex  justify-center ">
            Copyright reserved 2026
        </footer>
    </div>
}