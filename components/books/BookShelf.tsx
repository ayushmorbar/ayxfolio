'use client';

interface Book {
  title: string;
  url: string;
  started: string; // Date string
  cover?: string;
  olid?: string;
  isbn?: string;
  status?: string;
}

interface BookShelfProps {
  books: Book[];
}

export default function BookShelf({ books }: BookShelfProps) {
  // Group books by year
  const booksByYear: Record<string, Book[]> = {};

  books.forEach((book) => {
    const year = new Date(book.started).getFullYear().toString();
    if (!booksByYear[year]) {
      booksByYear[year] = [];
    }
    booksByYear[year].push(book);
  });

  const years = Object.keys(booksByYear).sort((a, b) => parseInt(b) - parseInt(a));

  return (
    <div className="books-shelf">
      {years.map((year) => (
        <div key={year} className="mb-5">
          <h1 id={`y${year}`} className="year-divider">
            {year}
          </h1>
          <ul className="list-unstyled d-flex flex-wrap justify-content-center">
            {(booksByYear[year] || []).map((book, idx) => (
              <li key={idx} className="book-item m-3">
                <figure className="cover">
                  <a
                    href={book.url}
                    className="cover-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {/* Cover Image Logic */}
                    <img
                      alt={`${book.title} cover`}
                      src={
                        book.cover
                          ? book.cover
                          : book.olid
                            ? `https://covers.openlibrary.org/b/olid/${book.olid}-L.jpg?default=false`
                            : book.isbn
                              ? `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg?default=false`
                              : '/assets/img/book_covers/placeholder.jpg'
                      }
                      style={{ height: '200px', objectFit: 'cover' }}
                      className="book-cover shadow-sm"
                    />

                    {/* Status Badge */}
                    <figcaption
                      className={`status-badge ${book.status?.toLowerCase() || 'uncategorized'}`}
                    >
                      {book.status?.toUpperCase() || 'UNCATEGORIZED'}
                    </figcaption>
                  </a>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
