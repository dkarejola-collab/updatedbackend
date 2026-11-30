import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { RowDataPacket, OkPacket } from 'mysql2';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class TransactionsService {
constructor(private db: DatabaseService) {}

private pool =() => this.db.getPool();

async createTransaction(user_id: number, book_id: number, borrow_date: number, due_date: number, return_date: number) {
// const hashed = await bcrypt.hash(password, 10);

const [result] = await this.pool().execute<OkPacket>(
'INSERT INTO transactions (user_id, book_id, borrow_date, due_date, return_date) VALUES (?, ?, ?, ?, ?)',
[user_id, book_id, borrow_date, due_date, return_date],
);
return { id: result.insertId, user_id, book_id, borrow_date, due_date, return_date };
}

async findById(id: number) {
const [rows] = await this.pool().execute<RowDataPacket[]>(
'SELECT * FROM transactions WHERE transaction_id = ? ',
[id],
);
return rows [0];
}

async getAll() {
const [rows] = await this.pool().execute<RowDataPacket[]>(
'SELECT * FROM transactions',
);
return rows;
}

async updateTransaction(id: number, partial: { user_id?: number; book_id?: number; borrow_date?: number; due_date?: number; return_date?: number }) {
const fields: string[] = [];
const values: any[] = [];

if (partial.user_id) {
fields.push('user_id =?');
values.push(partial.user_id);
}

if (partial.book_id) {
fields.push('book_id = ?');
values.push(partial.book_id);
}

if (partial.borrow_date) {
fields.push('borrow_date =?');
values.push(partial.borrow_date);
}

if (partial.due_date) {
fields.push('due_date =?');
values.push(partial.due_date);
}

if (partial.return_date) {
fields.push('return_date =?');
values.push(partial.return_date);
}

if (fields.length === 0) return await this.findById(id);
values.push(id);
const sql = `UPDATE transactions SET ${fields.join(', ')} WHERE transaction_id = ?`;
await this.pool().execute(sql, values);
return this.findById(id);
}

async deleteTransaction(id: number) {
const [res] = await this.pool().execute<OkPacket>('DELETE FROM transactions WHERE transaction_id = ?', [id]);
return res.affectedRows > 0;
}
}