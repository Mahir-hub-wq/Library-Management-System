// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'
import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import ProtectedRoutes from "./shared/ProtectedRoutes";
import AdminLayout from "./admin/AdminLayout";
import AdminDashBoardPage from "./admin/AdminDashBoardPage";
import AdminBooksPages from "./admin/AdminBooksPages";
import AdminUsersPage from "./admin/AdminUsersPage";
import AdminFinesPage from "./admin/AdminFinesPage";
import UserLayout from "./user/UserLayout";
import UserDashBoardPage from "./user/UserDashBoardPage";
import UserBooksPage from "./user/UserBooksPage";
import UserEditProfile from "./user/UserEditProfile";

function App() {
  // const [count, setCount] = useState(0)

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />

      {/* Protected Routes */}
      {/* FOR ADMIN */}
      <Route element={<ProtectedRoutes allowedRole="admin" />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />

          <Route path="dashboard" element={<AdminDashBoardPage />} />
          <Route path="books" element={<AdminBooksPages />} />
          <Route path="users" element={<AdminUsersPage />} />
          <Route path="fines" element={<AdminFinesPage />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoutes allowedRole="user" />}>
        <Route path="/user" element={<UserLayout />}>
          <Route index element={<Navigate to="/user/dashboard" replace />} />
          <Route path="dashboard" element={<UserDashBoardPage />} />
          <Route path="books" element={<UserBooksPage />} />
          <Route path="profile" element={<UserEditProfile />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
