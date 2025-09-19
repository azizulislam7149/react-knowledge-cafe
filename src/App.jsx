import { useState } from "react";
import "./App.css";
import Blogs from "./components/blogs/Blogs";
import Bookmarks from "./components/bookmarks/Bookmarks";
import Header from "./components/header/Header";

function App() {
  const [bookmarks, setBookmarks] = useState([]);

  const [readingTime, setReadingTime] = useState(0);

  const handleupdateReadingTime =  (id,  time) => {
    console.log("reading time", time)
    const newReadingTime = readingTime + time;
    setReadingTime(newReadingTime);

    const remainingBooks  = bookmarks.filter(bookmark => bookmark.reading_time !== id);
    setBookmarks(remainingBooks);
  }

  const handleAddTobookmark = (blog) => {
    console.log("Bookmark adding soon", blog);
    const newBookmark = [...bookmarks, blog];
    setBookmarks(newBookmark);
  };

  return (
    <>
      <Header />

      <div className="max-w-7xl mx-auto mt-6 flex flex-col lg:flex-row gap-6 px-4">
        {/* Blogs Section */}
        <div className="flex-1">
          <Blogs handleAddTobookmark={handleAddTobookmark}
          handleupdateReadingTime={handleupdateReadingTime} />
        </div>

        {/* Bookmarks Section */}
        <div className="w-full lg:w-1/3">
          <Bookmarks bookmarks={bookmarks} readingTime={readingTime} />
        </div>
      </div>
    </>
  );
}

export default App;
