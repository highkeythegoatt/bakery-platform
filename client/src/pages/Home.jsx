import { Link } from "react-router-dom"

export default function Home(){

    return(

        <div>
           <p>THis is Home</p>
            <Link to="/admin">Admin</Link>
        </div>
       
    )
}