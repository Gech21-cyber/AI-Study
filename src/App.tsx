import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import AddTask from './pages/AddTask';
import Menu from './pages/Menu';
import MenuSection from './pages/MenuSection';
import Profile from './pages/Profile';

export function App() {
  return (
    <AppProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/add" element={<AddTask />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/menu/:section" element={<MenuSection />} />
            <Route path="/schedule" element={<Navigate to="/menu" replace />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </Layout>
      </Router>
    </AppProvider>
  );
}
