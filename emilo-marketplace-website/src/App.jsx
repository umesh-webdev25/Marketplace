import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { DashboardPage } from './pages/DashboardPage';
import { PlaceholderPage } from './pages/PlaceholderPage';
import { Storefront } from './pages/Storefront';
import { MarketplaceNamePage } from './pages/MarketplaceNamePage';
import { DomainPage } from './pages/DomainPage';
import { OutgoingEmailPage } from './pages/OutgoingEmailPage';
import { LocalizationPage } from './pages/LocalizationPage';
import { AccessControlPage } from './pages/AccessControlPage';
import { ProtectedRoute } from './components/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        {/* Public Storefront Route */}
        <Route path="/store/:storeSlug" element={<Storefront />} />
        
        {/* Protected Dashboard Routes */}
        <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/dashboard/build/marketplace-name" element={<ProtectedRoute><MarketplaceNamePage /></ProtectedRoute>} />
        <Route path="/dashboard/build/domain" element={<ProtectedRoute><DomainPage /></ProtectedRoute>} />
        <Route path="/dashboard/build/email" element={<ProtectedRoute><OutgoingEmailPage /></ProtectedRoute>} />
        <Route path="/dashboard/build/localization" element={<ProtectedRoute><LocalizationPage /></ProtectedRoute>} />
        <Route path="/dashboard/build/access-control" element={<ProtectedRoute><AccessControlPage /></ProtectedRoute>} />
        <Route path="/dashboard/*" element={<ProtectedRoute><PlaceholderPage /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
