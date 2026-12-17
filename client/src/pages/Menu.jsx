import axios from "../../../server/src/api/axios.js"
import { useState, useEffect } from "react"
import Cakecard from "../components/Cakecard.jsx";
export default function Menu() {

    const [err, setErr] = useState()
    const [loading, setLoading] = useState(true)
    const[productData,setProductData]=useState([]);

    useEffect(() => {
        async function fetchData() {
            try {
                setLoading(true)
                const response = await axios.get('/allproducts', {

                    headers: {
                        'Content-Type': 'application/json',
                    }
                }
                );

                console.log(response.data)

                setProductData(response.data)
                

            } catch (err) {

                if (err.response) {
                    // Server responded with an error status (4xx, 5xx)
                    console.log(err.response.status);
                    console.log(err.response.data);

                } else if (err.request) {
                    // Request was sent, but no response received
                    console.log("No response from server");

                } else {
                    // Something went wrong while setting up the request
                    console.log(err.message);
                }

            }finally {
            setLoading(false);
        }
        }

        fetchData()
    }, [])


    return (

        <div>
            {productData.map((e,idx)=>{
                return <Cakecard key={idx} cake={e}/>
                
               
            })}
        </div>
    )
}