import { Navigate, Route, Routes, useLocation } from "react-router-dom";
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
import ChatWidget from "./components/ChatWidget"; // CHANGE: path to where you saved it

function App() {
  const { pathname } = useLocation();

  // Show the chat only inside the protected areas, with the matching role
  const chatRole = pathname.startsWith("/admin")
    ? "admin"
    : pathname.startsWith("/user")
    ? "user"
    : null;

  return (
    <>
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

        {/* FOR USER (STUDENT) */}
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

      {chatRole && <ChatWidget key={chatRole} role={chatRole} />}
    </>
  );
}

export default App;