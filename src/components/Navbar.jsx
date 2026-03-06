import { Link } from "react-router-dom";
import "../styles/navbar.css";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <nav className="nav">
      <motion.h2
        whileHover={{ scale: 1.2, color: "#38bdf8" }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        MyBlog
      </motion.h2>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/create">Create Blog</Link>
      </div>
    </nav>
  );
}