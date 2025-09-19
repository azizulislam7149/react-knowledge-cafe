import React from "react";
import Bookmark from "../bookmark/Bookmark";

const Bookmarks = ({ bookmarks , readingTime }) => {
  return (
    <div className="bg-gray-50 p-4 rounded-xl shadow-md sticky top-4">
            <h2> Reading Time: {readingTime} <span>min read</span> </h2>

        <h2 className="text-xl font-semibold mb-4"> 
          My Bookmarks: {bookmarks.length}
        </h2>

      <div className="space-y-4">
        {bookmarks.map((bookmark , idx) => (
          <Bookmark key={idx} bookmark={bookmark} />
        ))}
      </div>
    </div>
  );
};

export default Bookmarks;
