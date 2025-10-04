import React from "react";
import { Link, useLoaderData, useParams } from "react-router";

const BookDetails = () => {
  const { id } = useParams();
  const bookId = parseInt(id);
  const data = useLoaderData();

  const singleBook = data.find((book) => book.bookId === bookId);

  const book = singleBook;

  return (
    <div className="max-w-11/12 mx-auto  lg:flex justify-center items-center py-4">
      <div className=" lg:w-1/2 ">
        <img
          src={book.image}
          alt={book.bookName}
          className="mx-auto w-[300px] rounded-2xl bg-gray-200 p-5"
        />
      </div>
      <div className="lg:w-1/2">
        <h2 className="banner text-3xl font-bold mb-5">{book.bookName}</h2>
        <p className="mt-4 text-lg">By: {book.author}</p>
        <hr />
        <p className="text-md font-bold py-2">{book.category}</p>
        <hr />
        <p className="mt-4 text-gray-700 italic">
          <span className="text-2xl font-medium">Review : </span>"{book.review}"
        </p>
        <p className="text-2xl font-medium mt-3">Tag:
          {book.tags.map((tag, index) => (
            <span
              key={index}
              className="bg-green-200 px-5 py-1 rounded-xl text-xl text-[#23BE0A] mx-1"
            >
              {tag}
            </span>
          ))}
        </p>
        <br />
        <hr />
        <p className="text-md mt-2">Number of Pages : {book.totalPages}</p>
        <p className="text-md mt-2">Publisher : {book.publisher}</p>
        <p className="text-md mt-2">
          Year of Publishing : {book.yearOfPublishing}
        </p>
        <p className="text-md mt-2">Rating : {book.rating}</p>
        <div className="flex gap-2">
          <button className="btn border px-3 py-1 hover:bg-[#50B1C9] hover:text-white">
            Mar as Read
          </button>
          <button className="btn border px-3 py-1 hover:bg-[#50B1C9] hover:text-white">
            Add To Wishlist
          </button>{" "}
        </div>
        {/* <br />
        <Link to="/" className="btn btn-primary">
          Back to Home
        </Link> */}
      </div>
    </div>
  );
};

export default BookDetails;
