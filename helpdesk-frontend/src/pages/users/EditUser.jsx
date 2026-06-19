
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AdminLayout from "../../layouts/AdminLayout";
import api from "../../services/api";
import { toast } from "react-toastify";

function EditUser() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("agent");

    const [loading, setLoading] =
        useState(true);

    useEffect(() => {

        loadUser();

    }, []);

    const loadUser = async () => {

        try {

            const response =
                await api.get(
                    `/users/${id}`
                );

            const user =
                response.data.data;

            setName(user.name);
            setEmail(user.email);
            setRole(user.role);

        } catch (error) {

            console.error(error);

            toast.error(
                "Failed to load user"
            );

        } finally {

            setLoading(false);

        }

    };

    const updateUser = async (e) => {

        e.preventDefault();

        try {

            await api.put(
                `/users/${id}`,
                {
                    name,
                    email,
                    role
                }
            );

            toast.success(
                "User updated successfully"
            );

            navigate("/users");

        } catch (error) {

    console.log(
        error.response?.data
    );

    toast.error(
        "Failed to update user"
    );
}

    };

    if (loading) {

        return (

            <AdminLayout>

                <div className="text-center py-5">

                    <div className="spinner-border text-primary"></div>

                </div>

            </AdminLayout>

        );

    }

    return (

        <AdminLayout>

            <div className="card border-0 shadow-sm">

                <div className="card-header">

                    <h3 className="mb-1">
                        Edit User
                    </h3>

                    <p className="text-muted mb-0">
                        Update user information
                    </p>

                </div>

                <div className="card-body">

                    <form
                        onSubmit={updateUser}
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
                                    onChange={(e)=>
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
                                    onChange={(e)=>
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
                                    Role
                                </label>

                                <select
                                    className="form-select"
                                    value={role}
                                    onChange={(e)=>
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
                            >
                                Update User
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

export default EditUser;

