import React, { useEffect, useState } from "react";
import Blog from "./Blog";

const Blogs = ({ handleAddTobookmark, handleupdateReadingTime }) => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch("blogs.json")
      .then((res) => res.json())
      .then((data) => setBlogs(data));
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">My Blogs</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {blogs.map((blog) => (
          <Blog
            key={blog.id}
            blog={blog}
            handleAddTobookmark={handleAddTobookmark}
            handleupdateReadingTime={handleupdateReadingTime}
          />
        ))}
      </div>
    </div>
  );
};

export default Blogs;
