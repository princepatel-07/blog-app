import BlogCard from "../components/BlogCard";
import { motion } from "framer-motion";
import "../styles/home.css";

export default function Home({ blogs, onDelete, onEdit }) {
  // Only first 12 blogs
  const latestBlogs = blogs.slice(0, 12);

  return (
    <div className="container">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Latest Blogs
      </motion.h1>

      <div className="grid">
        {latestBlogs.map((blog) => (
          <BlogCard
            key={blog.id}
            blog={blog}
            onDelete={() => onDelete(blog.id)}
            onEdit={() => {
              const newTitle = prompt("Edit title:", blog.title);
              const newBody = prompt("Edit content:", blog.body);
              if (newTitle && newBody) {
                onEdit(blog.id, { ...blog, title: newTitle, body: newBody });
              }
            }}
          />
        ))}
      </div>
    </div>
  );
}