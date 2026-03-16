import { Outlet } from 'react-router-dom';
import TopNav from '../components/TopNav';
import SideNav from '../components/SideNav';
import './MainLayout.css';

const MainLayout = () => {
  return (
    <div className="layout-container">
      <TopNav />
      <div className="layout-body">
        <SideNav />
        <main className="main-content">
          <div className="content-wrapper animate-fade-in">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
