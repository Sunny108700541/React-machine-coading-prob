import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import './App.css'
import './index.css';
import Header from './components/Header.jsx'
import Login from './components/login.jsx'
import Upload from './components/upload.jsx'
import HomePage from './components/homepage.jsx';
import Product from './components/product.jsx';
import Otpage from "./components/otpage.jsx";
import Chipsinput from "./components/chipsinput.jsx";

function App() {
  return (
    <Router>
      {/* Header and Navbar */}
      <Header />
      <nav className="bg-blue-500 text-white p-4 flex gap-4">
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/upload">Upload File</Link>
        <Link to="/product" >Products</Link>
        <Link to="/otp" >OTP</Link>
        <Link to="/chip-input" >chip-input</Link>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/product" element={<Product />} />
        <Route path="/otp" element={<Otpage />} />
        <Route path="/chip-input" element={<Chipsinput />} />
      </Routes>
    </Router>
  );
}

export default App;
