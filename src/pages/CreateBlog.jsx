import { useState } from "react";
import { motion } from "framer-motion";
import "../styles/form.css";

export default function CreateBlog({ addBlog }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const submitBlog = (e) => {
    e.preventDefault();
    if (!title || !content) return alert("Please fill all fields");

    const newBlog = {
      id: Date.now(), // temporary ID
      title,
      body: content,
    };

    addBlog(newBlog); // ← add blog to App state
    setTitle("");
    setContent("");
    alert("Blog created successfully!");
  };

  return (
    <motion.div
      className="form-box"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2>Create Blog</h2>
      <form onSubmit={submitBlog}>
        <input
          type="text"
          placeholder="Blog Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Blog Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <motion.button
          whileHover={{ scale: 1.05, backgroundColor: "#1e40af" }}
          whileTap={{ scale: 0.95 }}
        >
          Create
        </motion.button>
      </form>
    </motion.div>
  );
}