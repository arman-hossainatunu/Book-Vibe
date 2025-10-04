import React from "react";
import Banner from "../Components/Banner";
import { useLoaderData } from "react-router"; // ✅
import Book from "../Components/Book";

const Home = () => {
  const books = useLoaderData();
  const bookList = Array.isArray(books) ? books : books.books || [];

  return (
    <div className="max-w-11/12 mx-auto">
      <Banner />
      <h1 className="text-3xl font-bold mb-4 text-center">Books</h1>
      <div className="grid grid-cols-1 text-center lg:grid-cols-3 gap-5">
        {bookList.map((book) => (
          <Book key={book.bookId} book={book} />
        ))}
      </div>
    </div>
  );
};

export default Home;
