import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';

// ✅ User-side pages
import Home from './pages/Home';
import SearchPage from './pages/SearchPage';
import FeedbackPage from './pages/FeedbackPage';
import ProfilePage from './pages/ProfilePage';
import PhoneComparePage from './pages/PhoneComparePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

// ✅ Admin-side pages
import DashboardPage from './admin/Dashboard';
import AddPhonePage from './admin/AddPhone';
import ViewPhonesPage from './admin/ViewPhones';
import ViewUsersPage from './admin/ViewUsers';
import ViewFeedbackPage from './admin/ViewFeedback';
import LogoutPage from './admin/Logout';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    setIsAdmin(false);
  };

  return (
    <Router>
      <Routes>
        {/* ✅ User Pages */}
        <Route path="/" element={<Home />} />
        <Route
          path="/search"
          element={isLoggedIn ? <SearchPage /> : <Navigate to="/login" />}
        />
        <Route
          path="/feedback"
          element={isLoggedIn ? <FeedbackPage /> : <Navigate to="/login" />}
        />
        <Route
          path="/profile"
          element={<ProfilePage handleLogout={handleLogout} />}
        />
        <Route
          path="/phonecompare"
          element={isLoggedIn ? <PhoneComparePage /> : <Navigate to="/login" />}
        />

        {/* ✅ Admin Pages */}
        <Route
          path="/admin/dashboard"
          element={isLoggedIn && isAdmin ? <DashboardPage /> : <Navigate to="/login" />}
        />
        <Route
          path="/admin/add-phone"
          element={isLoggedIn && isAdmin ? <AddPhonePage /> : <Navigate to="/login" />}
        />
        <Route
          path="/admin/view-phones"
          element={isLoggedIn && isAdmin ? <ViewPhonesPage /> : <Navigate to="/login" />}
        />
        <Route
          path="/admin/view-users"
          element={isLoggedIn && isAdmin ? <ViewUsersPage /> : <Navigate to="/login" />}
        />
        <Route
          path="/admin/view-feedback"
          element={isLoggedIn && isAdmin ? <ViewFeedbackPage /> : <Navigate to="/login" />}
        />
        <Route
          path="/admin/logout"
          element={isLoggedIn && isAdmin ? <LogoutPage /> : <Navigate to="/login" />}
        />
       

        {/* ✅ Auth routes */}
        <Route path="/login" element={<LoginPage setIsLoggedIn={setIsLoggedIn} setIsAdmin={setIsAdmin} />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* ✅ Catch-all route */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
