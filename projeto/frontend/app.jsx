import{Browser, routes, route} from ' react-router-dom'
import Login from './pages/login'
import Dashboard from './pages/dahsboard'

export default function App(){
    return(
        <BrowserRouter>
        <routes>
        <route path="/" element={<Login/>}/>
        <route path="/dashboard" element={<Dashboard/>}/>
        </routes>
        </BrowserRouter>
    )
}
 //Kauã Silva Rocha
 //Ra:23025404