import React from "react";

const Bookmark = ({ bookmark }) => {
  const { name, cover, author, author_img, reading_time, posted_date, hash_tags } = bookmark;

  return (
    <div className="border rounded-lg p-3 bg-white shadow-sm">
      <img
        src={cover}
        alt={name}
        className="w-full h-32 object-cover rounded-md mb-2"
      />
      <h3 className="font-semibold text-lg">{name}</h3>
      <div className="flex items-center gap-2 mt-2">
        <img
          src={author_img}
          alt={author}
          className="w-8 h-8 rounded-full border"
        />
        <p className="text-sm text-gray-700">By {author}</p>
      </div>
      <div className="text-sm text-gray-600 mt-2">
        <p>⏱ {reading_time}</p>
        <p>📅 {posted_date}</p>
      </div>
      {hash_tags && (
        <p className="mt-2 text-xs text-blue-500">
          {hash_tags.map((tag) => `#${tag}`).join(" ")}
        </p>
      )}
    </div>
  );
};

export default Bookmark;
