import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import BlogDetails from "./pages/BlogDetails";
import CreateBlog from "./pages/CreateBlog";
import { getBlogs } from "./api/blogApi";

function App() {
  const [blogs, setBlogs] = useState([]);

  // Initial fetch from API
  useEffect(() => {
    getBlogs().then((res) => setBlogs(res.data));
  }, []);

  // Add new blog function
  const addBlog = (newBlog) => {
    setBlogs([newBlog, ...blogs]); // prepend to top
  };

  // Delete blog
  const deleteBlog = (id) => {
    setBlogs(blogs.filter((b) => b.id !== id));
  };

  // Edit blog
  const editBlog = (id, updatedBlog) => {
    setBlogs(blogs.map((b) => (b.id === id ? updatedBlog : b)));
  };

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              blogs={blogs}
              setBlogs={setBlogs}
              onDelete={deleteBlog}
              onEdit={editBlog}
            />
          }
        />
        <Route
          path="/create"
          element={<CreateBlog addBlog={addBlog} />}
        />
        <Route path="/blog/:id" element={<BlogDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;