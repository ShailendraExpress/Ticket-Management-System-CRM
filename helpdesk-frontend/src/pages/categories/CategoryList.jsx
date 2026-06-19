import AdminLayout from "../../layouts/AdminLayout";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

import Swal from "sweetalert2";

function CategoryList() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        loadCategories();
    }, []);

    const loadCategories = async () => {
        try {
            const response = await api.get("/categories");
            setCategories(response.data.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };



    const handleDelete = async (id) => {

    const result = await Swal.fire({
        title: "Delete Category?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#dc3545",
        cancelButtonColor: "#6c757d",
        confirmButtonText: "Yes, delete it!"
    });

    if (!result.isConfirmed) return;

    try {

        await api.delete(`/categories/${id}`);

        setCategories(
            categories.filter(
                (category) => category.id !== id
            )
        );

        Swal.fire({
            title: "Deleted!",
            text: "Category has been deleted.",
            icon: "success"
        });

    } catch (error) {

        console.error(error);

        Swal.fire({
            title: "Error!",
            text: "Failed to delete category.",
            icon: "error"
        });

    }
};





    const filteredCategories = categories.filter((category) =>
        category.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <AdminLayout>

            <div className="card border-0 shadow-sm">

                <div className="card-header">
                   

                    <div className="d-flex justify-content-between align-items-start pb-3">

                        <div>

                            <h3 className="mb-1">
                                Categories
                            </h3>

                            <p className="text-muted mb-0">
                                Manage categories used across the helpdesk.
                            </p>

                        </div>

                        <button
                            className="btn btn-primary"
                            onClick={() => navigate("/categories/create")}
                        >
                            <i className="fas fa-plus me-2"></i>
                            New Category
                        </button>

                    </div>

                </div>

                <div className="card-body">

                    {/* Search */}

                    <div className="row mb-4">

                        <div className="col-md-4">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search categories..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>

                        <div className="col-md-3">
                            <select className="form-select">
                                <option>All Status</option>
                                <option>Active</option>
                                <option>Inactive</option>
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
                                         <th>S.No</th>
                                        <th>Name</th>
                                        <th>Status</th>
                                        <th>Created</th>
                                        <th width="100">Actions</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {filteredCategories.length > 0 ? (

                                        filteredCategories.map((category) => (

                                            <tr key={category.id}>
                                                <td>
                                                    <div className="fw-semibold">
                                                        {category.id}
                                                    </div>
                                                </td>

                                                <td>
                                                    <div className="">
                                                        {category.name}
                                                    </div>
                                                </td>

                                                <td>
                                                    {category.status ? (
                                                        <span className="text-success fw-medium">
                                                            ● Active
                                                        </span>
                                                    ) : (
                                                        <span className="text-danger fw-medium">
                                                            ● Inactive
                                                        </span>
                                                    )}
                                                </td>

                                                <td>
                                                    {new Date(
                                                        category.created_at
                                                    ).toLocaleDateString()}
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
                                                                            `/categories/edit/${category.id}`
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
                                                                        onClick={() => handleDelete(category.id)}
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
                                                colSpan="4"
                                                className="text-center text-muted py-4"
                                            >
                                                No Categories Found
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
                        Showing {filteredCategories.length} categories
                    </small>

                </div>

            </div>

        </AdminLayout>
    );
}

export default CategoryList;