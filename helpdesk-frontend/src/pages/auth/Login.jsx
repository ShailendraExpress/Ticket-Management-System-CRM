import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import { toast } from "react-toastify";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] =
        useState("");

    const [password, setPassword] =
        useState("");

    const [loading, setLoading] =
        useState(false);

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            const response =
                await api.post(
                    "/login",
                    {
                        email,
                        password
                    }
                );

            localStorage.setItem(
                "token",
                response.data.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(
                    response.data.user
                )
            );

            toast.success(
                "Login Successful"
            );

            navigate("/dashboard");

        } catch (error) {

            toast.error(
                "Invalid Credentials"
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div
            className="container vh-100 d-flex justify-content-center align-items-center"
        >

            <div
                className="card shadow"
                style={{
                    width: "400px"
                }}
            >

                <div className="card-body p-4">

                    <h3 className="text-center mb-4">
                        HelpDesk Login
                    </h3>

                    <form
                        onSubmit={
                            handleLogin
                        }
                    >

                        <div className="mb-3">

                            <label>
                                Email
                            </label>

                            <input
                                type="email"
                                className="form-control"
                                value={email}
                                onChange={(e) =>
                                    setEmail(
                                        e.target.value
                                    )
                                }
                            />

                        </div>

                        <div className="mb-3">

                            <label>
                                Password
                            </label>

                            <input
                                type="password"
                                className="form-control"
                                value={password}
                                onChange={(e) =>
                                    setPassword(
                                        e.target.value
                                    )
                                }
                            />

                        </div>

                        <button
                            className="btn btn-primary w-100"
                            disabled={loading}
                        >

                            {
                                loading
                                    ? "Logging..."
                                    : "Login"
                            }

                        </button>

                    </form>

                </div>

            </div>

        </div>

    );

}

export default Login;