import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { POSProvider } from './context/POSContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Selling from './pages/Selling';
import Inventory from './pages/Inventory';
import Logs from './pages/Logs';
import Reports from './pages/Reports';

function App() {
  return (
    <POSProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/selling" element={<Selling />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/logs" element={<Logs />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </Layout>
      </Router>
    </POSProvider>
  );
}

export default App;
