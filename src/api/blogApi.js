import axios from "axios";

const API = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

export const getBlogs = () => API.get("/posts");
export const getBlog = (id) => API.get(`/posts/${id}`);