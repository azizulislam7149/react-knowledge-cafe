import React from 'react';

const Blog = ({blog, handleAddTobookmark, handleupdateReadingTime}) => {

    const {id, name, cover,author, author_img, reading_time, posted_date, hash_tags} = blog
    return (
        <div className="border rounded-2xl shadow-md p-4 bg-white hover:shadow-lg transition">
      <div>
        <h3 className="text-sm text-gray-500 font-medium">#{id}</h3>
        <h3 className="text-lg font-semibold mt-1">{name}</h3>
        <img
          className="w-full h-48 object-cover rounded-xl mt-2"
          src={cover}
          alt={name}
        />
      </div>

      <div className="flex  justify-between items-center mt-4">
        <div className="flex items-center gap-2 flex-col">
          <img
            className="w-10 h-10 rounded-full border"
            src={author_img}
            alt={author}
          />
          <h3 className="font-medium">{author}</h3>
          <p> {hash_tags}</p>
          <button onClick={() => handleupdateReadingTime(reading_time)} className="btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl border-2 bg-blue-400 rounded-2xl">Mark as read</button>
        </div>
        <div className="text-right text-sm text-gray-600">
          <p>{reading_time}</p>
          <p>{posted_date}</p>
          <button onClick={() => handleAddTobookmark(blog)} className="btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl border-2 bg-blue-400 rounded-2xl">Bookmarks</button>
        </div>
      </div>
    </div>
  );
  
};

export default Blog;