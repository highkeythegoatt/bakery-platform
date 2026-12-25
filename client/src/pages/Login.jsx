import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../api/axios.js";
import { useAuth } from "../context/AuthContext";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    async function handleSubmit(e){
        e.preventDefault();
        setError('');
        setIsSubmitting(true);

        try{
            const res= await axios.post("/login",{email,password});

            login(res.data.user,res.data.accessToken);

            navigate(res.data.user?.role==="admin" ? "/admin" : "/")

        }catch(err){
            setError(err.response?.data?.message || "Login failed. Try Again.")
        }finally{
            setIsSubmitting(false)
        }
           
    }

    return (
        <form onSubmit={handleSubmit}>
            {error && <p style={{ color: "red" }}>{error}</p>}

            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />
            <input
                type="password"
                placeholder="Password"
                autoComplete="false"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />
            <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Logging in..." : "Login"}
            </button>
        </form>
    );
}