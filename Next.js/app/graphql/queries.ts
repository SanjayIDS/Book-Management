import { gql } from '@apollo/client';

export const GET_BOOKS = gql`
  query GetBooks {
    books {
      id
      title
      price
    }
  }
`;

export const GET_BOOK_BY_ID = gql`
  query GetBookById($bookId: Int!) {
    bookById(bookId: $bookId) {
      id
      title
      price
    }
  }
`;

export const ADD_BOOK = gql`
  mutation AddBook($title: String!, $price: Int!) {
    addBook(addBookArgs: { title: $title, price: $price })
  }
`;

export const UPDATE_BOOK = gql`
  mutation UpdateBook($id: Int!, $title: String, $price: Int) {
    updateBook(updateBookArgs: { id: $id, title: $title, price: $price })
  }
`;

export const DELETE_BOOK = gql`
  mutation DeleteBook($bookId: Int!) {
    deleteBook(bookId: $bookId)
  }
`;