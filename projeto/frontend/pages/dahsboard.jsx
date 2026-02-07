import { useEffect, useState } from "react"
import axios from 'axios '
export default function Dashboard(){
    cons [users, setUser] = useState([])
    useEffect(()=>{
        axios.get('http://localhost:3000/users').then(r=> setUser(r.data))
    },[])
    const del=(id)=> axios.delete('http://localhost:3000/users/{id}')
    return user.map(u=>(
        <div Key={u._id}>
            {u.email}
            <button onClick={()=>del(u._id)}>Excluir</button>
        </div>
    ))
    
}