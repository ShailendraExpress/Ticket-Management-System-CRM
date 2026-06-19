import { Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "../pages/dashboard/Dashboard";
import TicketList from "../pages/tickets/TicketList";
import CreateTicket from "../pages/tickets/CreateTicket";
import CreateCategory from "../pages/categories/CreateCategory";

import UserList from "../pages/users/UserList";
import CategoryList from "../pages/categories/CategoryList";
import Reports from "../pages/reports/Reports";
import Settings from "../pages/settings/Settings";

import EditCategory from "../pages/categories/EditCategory";
import EditTicket from "../pages/tickets/EditTicket";

import ViewTicket from "../pages/tickets/ViewTicket";

import CreateUser from "../pages/users/CreateUser";
import EditUser from "../pages/users/EditUser";

import Login from "../pages/auth/Login";
import ProtectedRoute from "./ProtectedRoute";

import AdminRoute from "./AdminRoute";

function AppRoutes() {
    return (
        <Routes>
            <Route
                path="/login"
                element={<Login />}
            />
            <Route
                path="/"
                element={
                    <Navigate
                        to="/login"
                    />
                }
            />

            <Route
                path="/dashboard"
                element={

                    <ProtectedRoute>

                        <Dashboard />

                    </ProtectedRoute>

                }
            />

            <Route
                path="/tickets"
                element={<TicketList />}
            />

            <Route
                path="/tickets/create"
                element={<CreateTicket />}
            />

            <Route
                path="/users"
                element={
                    <ProtectedRoute>
                        <AdminRoute>
                            <UserList />
                        </AdminRoute>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/categories"
                element={
                    <ProtectedRoute>
                        <AdminRoute>
                            <CategoryList />
                        </AdminRoute>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/reports"
                element={
                    <ProtectedRoute>
                        <AdminRoute>
                            <Reports />
                        </AdminRoute>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/settings"
                element={
                    <ProtectedRoute>
                        <AdminRoute>
                            <Settings />
                        </AdminRoute>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/categories/create"
                element={<CreateCategory />}
            />
            <Route
                path="/categories/edit/:id"
                element={<EditCategory />}
            />

            <Route
                path="/tickets/create"
                element={<CreateTicket />}
            />


            <Route
                path="/tickets/edit/:id"
                element={<EditTicket />}
            />

            <Route
                path="/tickets/view/:id"
                element={<ViewTicket />}
            />

            <Route
                path="/users"
                element={<UserList />}
            />

            <Route
                path="/users/create"
                element={
                    <ProtectedRoute>
                        <AdminRoute>
                            <CreateUser />
                        </AdminRoute>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/users/edit/:id"
                element={
                    <ProtectedRoute>
                        <AdminRoute>
                            <EditUser />
                        </AdminRoute>
                    </ProtectedRoute>
                }
            />

        </Routes>
    );
}

export default AppRoutes;