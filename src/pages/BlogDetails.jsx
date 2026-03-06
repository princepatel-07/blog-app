import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getBlog } from "../api/blogApi";
import { motion } from "framer-motion";
import "../styles/details.css";

export default function BlogDetails() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    getBlog(id).then((res) => setBlog(res.data));
  }, [id]);

  if (!blog) return <h2>Loading...</h2>;

  return (
    <motion.div
      className="detail"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1>{blog.title}</h1>
      <p>{blog.body}</p>
    </motion.div>
  );
}