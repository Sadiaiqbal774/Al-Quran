import React, { createContext, useState } from "react";
const Context = createContext();

export const MyContextProvider = ({ children }) => {
  const [fontSize, setFontSize] = useState(18);
  const [arabicFontSize, setArabicFontSize] = useState(24);
  const [bookmarks, setBookmarks] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  const addBookmark = (surah) => {
    setBookmarks((prev) => {
      if (prev.find((b) => b.number === surah.number)) return prev;
      return [...prev, { ...surah, bookmarkedAt: new Date().toISOString() }];
    });
  };

  const removeBookmark = (surahNumber) => {
    setBookmarks((prev) => prev.filter((b) => b.number !== surahNumber));
  };

  const isBookmarked = (surahNumber) => {
    return bookmarks.some((b) => b.number === surahNumber);
  };

  return (
    <Context.Provider
      value={{
        fontSize,
        setFontSize,
        arabicFontSize,
        setArabicFontSize,
        bookmarks,
        addBookmark,
        removeBookmark,
        isBookmarked,
        darkMode,
        setDarkMode,
      }}
    >
      {children}
    </Context.Provider>
  );
};

export default Context;
