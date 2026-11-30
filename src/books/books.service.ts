
import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { RowDataPacket, OkPacket } from 'mysql2';

@Injectable()
export class BooksService {
  constructor(private db: DatabaseService) {}

  private pool = () => this.db.getPool();

  // CREATE BOOK
  async createBook(
    title: string,
    author: string,
    isbn: string,
    total_copies: string,
    available_copies: string,
  ) {
    const [result] = await this.pool().execute<OkPacket>(
      `INSERT INTO books
       (title, author, isbn, total_copies, available_copies)
       VALUES (?, ?, ?, ?, ?)`,
      [title, author, isbn, total_copies, available_copies],
    );

    return {
      book_id: result.insertId,
      id: result.insertId,
      title,
      author,
      isbn,
      total_copies,
      available_copies,
    };
  }

  // GET BOOK BY ID
  async findById(id: number) {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      'SELECT * FROM books WHERE id = ?',
      [id],
    );

    if (rows.length === 0) {
      throw new NotFoundException('Book not found');
    }

    return {
      ...rows[0],
      book_id: rows[0].id,
    };
  }

  // GET ALL BOOKS
  async getAll() {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      'SELECT * FROM books ORDER BY id DESC',
    );

    return rows.map((book) => ({
      ...book,
      book_id: book.id,
    }));
  }

  // UPDATE BOOK
  async updateBook(
    id: number,
    partial: {
      title?: string;
      author?: string;
      isbn?: string;
      total_copies?: number;
      available_copies?: number;
    },
  ) {
    const fields: string[] = [];
    const values: any[] = [];

    if (partial.title !== undefined) {
      fields.push('title = ?');
      values.push(partial.title);
    }

    if (partial.author !== undefined) {
      fields.push('author = ?');
      values.push(partial.author);
    }

    if (partial.isbn !== undefined) {
      fields.push('isbn = ?');
      values.push(partial.isbn);
    }

    if (partial.total_copies !== undefined) {
      fields.push('total_copies = ?');
      values.push(partial.total_copies);
    }

    if (partial.available_copies !== undefined) {
      fields.push('available_copies = ?');
      values.push(partial.available_copies);
    }

    if (fields.length === 0) {
      return this.findById(id);
    }

    values.push(id);

    const sql = `
      UPDATE books
      SET ${fields.join(', ')}
      WHERE id = ?
    `;

    const [result] = await this.pool().execute<OkPacket>(sql, values);

    if (result.affectedRows === 0) {
      return this.findById(id);
    }

    return this.findById(id);
  }

  // DELETE BOOK
  async deleteBook(id: number) {
    const [result] = await this.pool().execute<OkPacket>(
      'DELETE FROM books WHERE id = ?',
      [id],
    );

    if (result.affectedRows === 0) {
      throw new NotFoundException('Book not found');
    }

    return {
      message: 'Book deleted successfully',
    };
  }
}
