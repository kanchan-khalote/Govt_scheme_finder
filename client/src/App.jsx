import { Routes, Route } from 'react-router-dom';
import { useAuth } from './context/Authcontext.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import AppLayout from './components/AppLayout.jsx';
import Landing from './pages/Landing.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import Home from './pages/Home.jsx';
import Profile from './pages/Profile.jsx';
import Matches from './pages/Matches.jsx';
import SchemeDetail from './pages/SchemeDetail.jsx';
import Chat from './pages/chat.jsx';

const Private = ({ children }) => (
  <ProtectedRoute>
    <AppLayout>{children}</AppLayout>
  </ProtectedRoute>
);

function HomeOrLanding() {
  const { user } = useAuth();
  return user ? (
    <AppLayout>
      <Home />
    </AppLayout>
  ) : (
    <Landing />
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeOrLanding />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/profile" element={<Private><Profile /></Private>} />
      <Route path="/matches" element={<Private><Matches /></Private>} />
      <Route path="/schemes/:slug" element={<Private><SchemeDetail /></Private>} />
      <Route path="/chat" element={<Private><Chat /></Private>} />
    </Routes>
  );
}