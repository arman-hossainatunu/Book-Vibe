import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import Root from "./Root";
import Home from "./Pages/Home";
import ListedBooks from "./Pages/ListedBooks";
import PagesToRead from "./Pages/PagestoRead";
import BookDetails from "./Components/BookDetails";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        loader: () => fetch("/bookData.json"),
        Component: Home,
      },

      {
        path: "listBook",
        Component: ListedBooks,
      },
      {
        path: "PagesToRead",
        Component: PagesToRead,
      },
      {
        path: "bookDetails/:id",
        Component: BookDetails,
        loader: () => fetch("/bookData.json"),
        // loader: async ({ params }) => {
        //   const res = await axios.get("/bookData.json");
        //   const books = res.data;

        //   const book = books.find((b) => b.bookId === parseInt(params.id));
        //   return book;
        // },
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>
);
