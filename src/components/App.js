import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchBooks,
  setSortBy,
  setOrder,
} from "./redux/booksSlice";

function BooksList() {
  const dispatch = useDispatch();

  const { books, sortBy, order, loading, error } = useSelector(
    (state) => state.books
  );

  useEffect(() => {
    dispatch(fetchBooks());
  }, [dispatch]);

  const handleSortChange = (event) => {
    dispatch(setSortBy(event.target.value));
  };

  const handleOrderChange = (event) => {
    dispatch(setOrder(event.target.value));
  };

  const sortedBooks = [...books].sort((a, b) => {
    const valueA = (a[sortBy] || "").toLowerCase();
    const valueB = (b[sortBy] || "").toLowerCase();

    const result = valueA.localeCompare(valueB);

    return order === "asc" ? result : -result;
  });

  if (loading) {
    return <h2>Loading books...</h2>;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  return (
    <div className="container">
      <h1>New York Times Books</h1>

      <div className="sorting-options">
        <select value={sortBy} onChange={handleSortChange}>
          <option value="title">Title</option>
          <option value="author">Author</option>
          <option value="publisher">Publisher</option>
        </select>

        <select value={order} onChange={handleOrderChange}>
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>

      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Publisher</th>
            <th>ISBN</th>
          </tr>
        </thead>

        <tbody>
          {sortedBooks.map((book, index) => (
            <tr key={book.primary_isbn13 || index}>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.publisher}</td>
              <td>{book.primary_isbn13}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {books.length === 0 && <p>No books found.</p>}
    </div>
  );
}

function App() {
  return <BooksList />;
}

export default App;
