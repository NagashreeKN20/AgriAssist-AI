
import { Bell, Search, UserCircle } from "lucide-react";

const Navbar = () => {
  return (
    <header className="navbar">
      <div>
        <h2>Smart Farming Dashboard</h2>
        <p>Welcome to your intelligent farming assistant 🌱</p>
      </div>

      <div className="nav-actions">
        <div className="search-box">
          <Search size={18} />
          <input placeholder="Search here..." />
        </div>

        <Bell size={21} />

        <div className="profile">
          <UserCircle size={32} />
          <span>Farmer</span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
