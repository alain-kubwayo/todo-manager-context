import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../contexts/AuthContext";



const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });
    const [error, setError] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);

        try {
            await login(formData);
            navigate("/");
        } catch (err) {
            setError(err.response?.data?.error);
        } finally {
            setIsSubmitting(false);
        }
    }


    return (
        <form onSubmit={handleSubmit} className="max-w-sm mx-auto space-y-3">
            <h1 className="text-2xl font-bold">Log in</h1>

            {error && <p className="text-red-500">{error}</p>}
            
            <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                className="w-full border rounded p-2"
            />

            <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                className="w-full border rounded p-2"
            />

            <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 text-white rounded p-2"
            >
                {isSubmitting ? "Logging in..." : "Log in"}
            </button>
        </form>
    );
}

export default Login;
