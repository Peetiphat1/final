import { URL } from "./constant"
import ListPet from "./ListPet"

export default async function Pet(){
    
    const data = await fetchpet()
    if(!data){
        return <p className="text-red-500 font-xl font-bold">Fetch Error!!</p>
    }

    return <ListPet data={data}/>
}

async function fetchpet() {
    try {
        return await (await fetch(URL)).json()
    }
    catch{
        return null
    }
    
}