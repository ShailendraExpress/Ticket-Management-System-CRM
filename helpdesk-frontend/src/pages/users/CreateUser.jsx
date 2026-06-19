import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../../layouts/AdminLayout";
import api from "../../services/api";
import { toast } from "react-toastify";

function CreateUser() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("agent");

    const [loading, setLoading] =
        useState(false);

    const saveUser = async (e) => {

        e.preventDefault();

        setLoading(true);

        try {

            await api.post(
                "/users",
                {
                    name,
                    email,
                    password,
                    role
                }
            );

            toast.success(
                "User created successfully"
            );

            navigate("/users");

        } catch (error) {

            console.error(error);

            toast.error(
                "Failed to create user"
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <AdminLayout>

            <div className="card border-0 shadow-sm">

                <div className="card-header">

                    <h3 className="mb-1">
                        Create User
                    </h3>

                    <p className="text-muted mb-0">
                        Add a new system user
                    </p>

                </div>

                <div className="card-body">

                    <form
                        onSubmit={saveUser}
                    >

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Name
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    value={name}
                                    onChange={(e) =>
                                        setName(
                                            e.target.value
                                        )
                                    }
                                    required
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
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
                                    required
                                />

                            </div>

                        </div>

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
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
                                    required
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Role
                                </label>

                                <select
                                    className="form-select"
                                    value={role}
                                    onChange={(e) =>
                                        setRole(
                                            e.target.value
                                        )
                                    }
                                >

                                    <option value="admin">
                                        Admin
                                    </option>

                                    <option value="agent">
                                        Agent
                                    </option>

                                    <option value="user">
                                        User
                                    </option>

                                </select>

                            </div>

                        </div>

                        <hr />

                        <div className="d-flex gap-2">

                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={loading}
                            >

                                {
                                    loading
                                        ? "Saving..."
                                        : "Create User"
                                }

                            </button>

                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() =>
                                    navigate("/users")
                                }
                            >
                                Cancel
                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </AdminLayout>

    );
}

export default CreateUser;

