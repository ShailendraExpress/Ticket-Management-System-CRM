
import AdminLayout from "../../layouts/AdminLayout";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

import Swal from "sweetalert2";

function UserList() {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = async () => {

        try {

            const response =
                await api.get("/users");

            setUsers(
                response.data.data
            );

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    };

    const handleDelete = async (id) => {

        const result = await Swal.fire({

            title: "Delete User?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#dc3545",
            cancelButtonColor: "#6c757d",
            confirmButtonText: "Yes, delete it!"

        });

        if (!result.isConfirmed) return;

        try {

            await api.delete(`/users/${id}`);

            setUsers(
                users.filter(
                    user => user.id !== id
                )
            );

            Swal.fire({
                title: "Deleted!",
                text: "User deleted successfully.",
                icon: "success"
            });

        } catch (error) {

            console.error(error);

            Swal.fire({
                title: "Error!",
                text: "Failed to delete user.",
                icon: "error"
            });

        }

    };

    const filteredUsers = users.filter((user) => {

        const matchSearch =

            user.name
                .toLowerCase()
                .includes(search.toLowerCase())

            ||

            user.email
                .toLowerCase()
                .includes(search.toLowerCase());

        const matchRole =

            roleFilter === ""

            ||

            user.role === roleFilter;

        return (
            matchSearch &&
            matchRole
        );

    });

    return (

        <AdminLayout>

            <div className="card border-0 shadow-sm">

                <div className="card-header">

                    <div className="d-flex justify-content-between align-items-start pb-3">

                        <div>

                            <h3 className="mb-1">
                                Users
                            </h3>

                            <p className="text-muted mb-0">
                                Manage system users.
                            </p>

                        </div>

                        <button
                            className="btn btn-primary"
                            onClick={() =>
                                navigate("/users/create")
                            }
                        >
                            <i className="fas fa-plus me-2"></i>
                            New User
                        </button>

                    </div>

                </div>

                <div className="card-body">

                    {/* Filters */}

                    <div className="row mb-4">

                        <div className="col-md-4">

                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search users..."
                                value={search}
                                onChange={(e) =>
                                    setSearch(
                                        e.target.value
                                    )
                                }
                            />

                        </div>

                        <div className="col-md-3">

                            <select
                                className="form-select"
                                value={roleFilter}
                                onChange={(e) =>
                                    setRoleFilter(
                                        e.target.value
                                    )
                                }
                            >

                                <option value="">
                                    All Roles
                                </option>

                                <option value="admin">
                                    Admin
                                </option>

                                <option value="agent">
                                    Agent
                                </option>

                                <option value="customer">
                                    Customer
                                </option>

                            </select>

                        </div>

                    </div>

                    {loading ? (

                        <div className="text-center py-5">

                            <div className="spinner-border text-primary"></div>

                        </div>

                    ) : (

                        <div className="table-responsive">

                            <table className="table table-hover align-middle">

                                <thead className="table-light">

                                    <tr>

                                        <th>ID</th>

                                        <th>Name</th>

                                        <th>Email</th>

                                        <th>Role</th>

                                        <th>Created</th>

                                        <th width="100">
                                            Actions
                                        </th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {filteredUsers.length > 0 ? (

                                        filteredUsers.map((user) => (

                                            <tr key={user.id}>

                                                <td>
                                                    {user.id}
                                                </td>

                                                <td>
                                                    {user.name}
                                                </td>

                                                <td>
                                                    {user.email}
                                                </td>

                                                <td>

                                                    {
                                                        user.role === "admin" && (

                                                            <span className="text-danger fw-medium">
                                                                ● Admin
                                                            </span>

                                                        )
                                                    }

                                                    {
                                                        user.role === "agent" && (

                                                            <span className="text-primary fw-medium">
                                                                ● Agent
                                                            </span>

                                                        )
                                                    }

                                                    {
                                                        user.role === "user" && (

                                                            <span className="text-success fw-medium">
                                                                ● User
                                                            </span>

                                                        )
                                                    }

                                                </td>

                                                <td>

                                                    {
                                                        new Date(
                                                            user.created_at
                                                        ).toLocaleDateString()
                                                    }

                                                </td>

                                                <td>

                                                    <div className="dropdown">

                                                        <button
                                                            className="btn btn-sm btn-light"
                                                            data-bs-toggle="dropdown"
                                                        >
                                                            <i className="fas fa-ellipsis-v"></i>
                                                        </button>

                                                        <ul className="dropdown-menu">

                                                            <li>

                                                                <button
                                                                    className="dropdown-item"
                                                                    onClick={() =>
                                                                        navigate(
                                                                            `/users/edit/${user.id}`
                                                                        )
                                                                    }
                                                                >
                                                                    <i className="fas fa-edit me-2"></i>
                                                                    Edit
                                                                </button>

                                                            </li>

                                                            <li>

                                                                <button
                                                                    className="dropdown-item text-danger"
                                                                    onClick={() =>
                                                                        handleDelete(
                                                                            user.id
                                                                        )
                                                                    }
                                                                >
                                                                    <i className="fas fa-trash me-2"></i>
                                                                    Delete
                                                                </button>

                                                            </li>

                                                        </ul>

                                                    </div>

                                                </td>

                                            </tr>

                                        ))

                                    ) : (

                                        <tr>

                                            <td
                                                colSpan="6"
                                                className="text-center text-muted py-4"
                                            >
                                                No Users Found
                                            </td>

                                        </tr>

                                    )}

                                </tbody>

                            </table>

                        </div>

                    )}

                </div>

                <div className="card-footer bg-white">

                    <small className="text-muted">
                        Showing {filteredUsers.length} users
                    </small>

                </div>

            </div>

        </AdminLayout>

    );
}

export default UserList;

