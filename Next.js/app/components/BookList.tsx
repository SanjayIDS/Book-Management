'use client';

import { useQuery, useMutation, useLazyQuery } from '@apollo/client';
import { GET_BOOKS, ADD_BOOK, UPDATE_BOOK, DELETE_BOOK, GET_BOOK_BY_ID } from '../graphql/queries';
import { useState, useEffect } from 'react';

export default function BookList() {
  const { loading, error, data, refetch } = useQuery(GET_BOOKS);
  const [addBook] = useMutation(ADD_BOOK);
  const [updateBook] = useMutation(UPDATE_BOOK);
  const [deleteBook] = useMutation(DELETE_BOOK);
  const [getBookById] = useLazyQuery(GET_BOOK_BY_ID);
  
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);

  const handleEdit = (id: number) => {
    setEditingId(id);
  };

  useEffect(() => {
    if (editingId) {
      getBookById({ variables: { bookId: editingId } })
        .then(({ data }) => {
          if (data?.bookById) {
            setTitle(data.bookById.title);
            setPrice(data.bookById.price.toString());
          }
        })
        .catch(console.error);
    }
  }, [editingId, getBookById]);

  const resetForm = () => {
    setTitle('');
    setPrice('');
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !price) return;
    
    try {
      if (editingId) {
        await updateBook({
          variables: {
            id: editingId,
            title,
            price: parseInt(price, 10)
          }
        });
      } else {
        await addBook({
          variables: {
            title,
            price: parseInt(price, 10)
          }
        });
      }
      resetForm();
      refetch();
    } catch (err) {
      console.error('Error saving book:', err);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await deleteBook({ 
          variables: { 
            bookId: id 
          } 
        });
        refetch();
        if (editingId === id) {
          resetForm();
        }
      } catch (err) {
        console.error('Error deleting book:', err);
      }
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div className="max-w-2xl mx-auto p-4 bg-slate-800 text-white">
      <h1 className="text-2xl font-bold mb-6">Book Management</h1>
      
      <form onSubmit={handleSubmit} className="mb-8 p-4 bg-slate-700 rounded-lg">
        <h2 className="text-xl font-semibold mb-4">
          {editingId ? 'Edit Book' : 'Add New Book'}
        </h2>
        <div className="flex gap-4 mb-4">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Book Title"
            className="flex-1 p-2 border rounded text-gray-800"
            required
          />
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Price"
            className="w-32 p-2 border rounded text-gray-800"
            required
            min="0"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            {editingId ? 'Update' : 'Add'} Book
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div>
        <h2 className="text-xl font-semibold mb-4">Book List</h2>
        {data?.books?.length === 0 ? (
          <p>No books found. Add some books to get started!</p>
        ) : (
          <ul className="space-y-2">
            {data?.books?.map((book: any) => (
              <li key={book.id} className="p-3 border border-gray-600 rounded-lg flex justify-between items-center">
                <div>
                  <h3 className="font-medium">{book.title}</h3>
                  <p className="text-sm text-gray-300">${book.price}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(book.id)}
                    className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(book.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}