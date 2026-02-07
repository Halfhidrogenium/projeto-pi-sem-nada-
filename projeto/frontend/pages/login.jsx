import axios from 'axios'

export default function Login(){
    const submit =async(e)=>{
        e.preventDefault()
        await axios.post('http://localhost:3000/users',{
            email:e.target.email.value,
            password: e.target.password.value})}
        
    } return ( <form onSubmit={submit}>
        <input name="email" placeholder="email" />
        <input name="password" type='password' placeholder='senha' />
        <button>cadastrar</button>
    </form>)
