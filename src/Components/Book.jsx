import React from "react";
import { Link } from "react-router"; 

const Book = ({ book }) => {
  return (
    <Link to={`/bookDetails/${book.bookId}`} className="block mb-5">
      
      <div className="card bg-base-100 shadow-sm">
        <figure className=" pt-10">
          <img src={book.image} alt={book.bookName} className="rounded-xl h-[450px] bg-gray-200 p-5" />
        </figure>
        <div className="card-body items-center text-center">
          <div className="flex items-center gap-5">
            {book.tags.map((tag, index) => (
              <p key={index} className="bg-green-100 px-5 py-2 rounded-xl text-xl text-[#23BE0A]">
                {tag}
              </p>
            ))}
          </div>
          <h2 className="card-title banner">{book.bookName}</h2>
          <p>By: {book.author}</p>
          <hr className="border-dashed" />
          <div className="flex justify-between gap-10">
            <h1 className="text-lg">Total Pages: {book.totalPages}</h1>
            <h1 className="text-lg">Rating: {book.rating}</h1>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Book;
