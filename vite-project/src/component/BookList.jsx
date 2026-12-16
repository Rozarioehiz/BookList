
import React, { useEffect, useState } from "react";
import styles from "./bookList.module.css";
import mockData from "./mockData";

const BookList = () => {

    const [data, setBooks] = useState([]);
    const [newBookTitle, setNewBookTitle] = useState([]);

    console.log(data);

    // Delete a book
    const deleteBook = (id) => {
        const filteredBooks = data.filter((book) => book.id !== id);
        setBooks(filteredBooks);
    };

    // add a book
    const addBook = (title) => {
        const newBook = {
            id: data.length + 1,
            title: title,
        };
        setBooks([...data, newBook]);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (newBookTitle.trim()) {
            addBook(newBookTitle.trim());
            setNewBookTitle("");
        }
    };

    // search a book
         const searchBook = () => {
            

         };

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const response = await mockData();
                setBooks(response.books);
            } catch (error) {
                console.log(error);
            }
        };

        fetchBooks();
    }, []);

    return (
        <div className={styles.wrapper}>
            <header>
                <div className={styles.pageBanner}>
                    <h1 className={styles.title}>Book Collections</h1>
                    <p>Books</p>

                    <form className={styles.searchBooks}>
                        <input type="text" placeholder="Search books..." />
                    </form>
                </div>
            </header>

            <div className={styles.bookList}>
                <h2 className={styles.title}>Books to Read</h2>

                <ul>
                    {data.map(({ id, title }) => (
                        <li key={id}>
                            <span className={styles.name}>{title}</span>

                            <span
                                onClick={() => deleteBook(id)}
                                className={styles.delete}
                            >
                                Delete
                            </span>
                        </li>
                    ))}
                </ul>
            </div>

            <form onSubmit={handleSubmit} className={styles.addBook}>

                <input
                 type="text"
                  placeholder="Add a book..." 
                  value={newBookTitle}
                  onChange={(e) => setNewBookTitle(e.target.value)}
                />
                <button type="submit">Add</button>
            </form>
        </div>
    );
};

export default BookList;
