import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "../api/axios.js"

function ProductDetails() {
    const { id } = useParams();
    const [cake, setCake] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchCake() {
            try {
                const res = await axios.get(`/products/${id}`);
                console.log(res)
                setCake(res.data.data);
            } catch (err) {
                setError("Cake not found");
            } finally {
                setLoading(false);
            }
        }

        fetchCake();
    }, [id]);

    if (loading) return <p>Loading...</p>;
    if (error || !cake) return <p>{error || "Cake not found"}</p>;

    return (
        <div>
            <Link to="/menu">← Back to Menu</Link>
            {cake.image && (
                <img
                    src={cake.image}
                    alt={cake.name}
                    style={{ width: "350px", height: "350px", objectFit: "cover" }}
                />
            )}
            <h1>{cake.name}</h1>
            <p>Category: {cake.category}</p>
            <p>Rs. {cake.price}</p>
            {cake.description && <p>{cake.description}</p>}
        </div>
    );
}

export default ProductDetails;