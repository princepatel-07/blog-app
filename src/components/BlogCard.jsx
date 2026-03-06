import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "../styles/card.css";

export default function BlogCard({ blog, onDelete, onEdit }) {
  return (
    <motion.div
      className="card"
      whileHover={{
        scale: 1.03,
        boxShadow: "0 25px 45px rgba(0,0,0,0.2)",
      }}
      transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
    >
      <h3>{blog.title}</h3>
      <p>{blog.body.length > 150 ? blog.body.substring(0, 150) + "..." : blog.body}</p>

      <div className="card-buttons">
        <Link to={`/blog/${blog.id}`} className="read-btn">Read More</Link>
        {onEdit && <button className="edit-btn" onClick={onEdit}>Edit</button>}
        {onDelete && <button className="delete-btn" onClick={onDelete}>Delete</button>}
      </div>
    </motion.div>
  );
}