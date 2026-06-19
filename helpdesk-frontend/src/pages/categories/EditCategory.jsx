import AdminLayout from "../../layouts/AdminLayout";
import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import api from "../../services/api";

function EditCategory() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        status: 1,
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        loadCategory();
    }, []);

    const loadCategory = async () => {

        try {

            const response = await api.get(`/categories/${id}`);

            setFormData({
                name: response.data.name,
                status: response.data.status,
            });

        } catch (error) {
            console.error(error);
        }

    };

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

            await api.put(`/categories/${id}`, formData);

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
                            Edit Category
                        </h3>

                        <p className="text-muted mb-0">
                            Update category information.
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
                                Update Category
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

export default EditCategory;