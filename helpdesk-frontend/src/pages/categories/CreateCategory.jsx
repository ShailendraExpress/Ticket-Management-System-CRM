import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../../layouts/AdminLayout";
import api from "../../services/api";
import { Link } from "react-router-dom";

function CreateCategory() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        status: true,
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            await api.post("/categories", formData);

            navigate("/categories");

        } catch (error) {

            if (error.response?.status === 422) {
                setErrors(error.response.data.errors);
            }

            console.error(error);
        }
    };

    return (
        <AdminLayout>
            <div className="mb-3">

                <Link
                    to="/categories"
                    className="text-decoration-none"
                >
                    <i className="fas fa-arrow-left me-2"></i>
                    Back to Categories
                </Link>

            </div>
            <div className="card">

                <div className="card-header">
                    <div className="mb-4">

                        <h3 className="mb-1">
                            Create Category
                        </h3>

                        <p className="text-muted mb-0">
                            Create a new category for organizing support tickets.
                        </p>

                    </div>
                </div>

                <div className="card-body">

                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">

                            <label className="form-label">
                                Category Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                className="form-control"
                                value={formData.name}
                                onChange={handleChange}
                            />

                            {errors.name && (
                                <small className="text-danger">
                                    {errors.name[0]}
                                </small>
                            )}

                        </div>

                        <div className="mb-3">

                            <label className="form-label">
                                Status
                            </label>

                            <select
                                name="status"
                                className="form-select"
                                value={formData.status}
                                onChange={handleChange}
                            >
                                <option value={1}>
                                    Active
                                </option>

                                <option value={0}>
                                    Inactive
                                </option>
                            </select>

                        </div>

                        <div className="d-flex gap-2">

                            <button
                                type="submit"
                                className="btn btn-primary"
                            >
                                Save Category
                            </button>

                            <Link
                                to="/categories"
                                className="btn btn-secondary"
                            >
                                Cancel
                            </Link>

                        </div>

                    </form>

                </div>

            </div>

        </AdminLayout>
    );
}

export default CreateCategory;