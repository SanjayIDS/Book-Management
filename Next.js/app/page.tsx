'use client';

import { ApolloProvider } from '@apollo/client';
import { client } from './lib/apollo-client';
import BookList from './components/BookList';

export default function Home() {
  return (
    <div>
      Hello there
      <ApolloProvider client={client}>
        <main className="min-h-screen p-8 bg-gray-50">
          <BookList />
        </main>
      </ApolloProvider>
    </div>
  );
}