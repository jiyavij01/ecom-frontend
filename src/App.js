import React, { useState } from 'react';
import TopNavbar from './components/TopNavbar/TopNavbar';
import SideNavbar from './components/SideNavbar/SideNavbar';
import DashboardPage from './components/Dashboard/DashboardPage'; 
import ProductsPage from './components/Products/ProductsPage'; 
import OrdersPage from './components/Orders/OrdersPage';
import ProfilePage from './components/Profile/ProfilePage'; 
import LoginPage from './components/Form/LoginPage'; 

function App() {
  const [activePage, setActivePage] = useState('overview');
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb', margin: 0, padding: 0 }}>
      {/* Structural App Shell Frames */}
      <TopNavbar onLoginClick={() => setIsLoginOpen(true)} />
      <SideNavbar activePage={activePage} onPageChange={setActivePage} />
      
      {/* Central View Content Grid Canvas */}
      <main style={{ paddingTop: '85px', paddingLeft: '265px', paddingRight: '24px', paddingBottom: '40px' }}>
         {activePage === 'overview' && <DashboardPage />}
         {activePage === 'products' && <ProductsPage />}
         {activePage === 'orders' && <OrdersPage />} 
         {activePage === 'profile' && <ProfilePage />}
      </main>

      {/* Pop-up Overlay Component Layer */}
      {isLoginOpen && (
          <LoginPage onClose={() => setIsLoginOpen(false)} />
      )}
    </div>
  );
}

export default App;