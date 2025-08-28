import { Book, BookFormData } from '../types/Book';

// Replace 'YOUR_ENDPOINT' with your actual crudcrud.com endpoint
const API_URL = 'https://crudcrud.com/api/YOUR_ENDPOINT/livros';

export const bookService = {
  // Get all books
  async getBooks(): Promise<Book[]> {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching books:', error);
      throw error;
    }
  },

  // Add a new book
  async addBook(book: BookFormData): Promise<Book> {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(book),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error adding book:', error);
      throw error;
    }
  },

  // Delete a book
  async deleteBook(id: string): Promise<void> {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      console.error('Error deleting book:', error);
      throw error;
    }
  },

  // Update book status (optional feature)
  async updateBookStatus(id: string, status: 'Lido' | 'Não lido'): Promise<Book> {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error updating book status:', error);
      throw error;
    }
  },
};
