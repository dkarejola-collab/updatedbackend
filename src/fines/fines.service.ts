import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { RowDataPacket, OkPacket } from 'mysql2';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class FinesService {
constructor(private db: DatabaseService) {}

private pool =() => this.db.getPool();

async createFine(user_id: string, transaction_id: string, amount: string, status: string) {
// const hashed = await bcrypt.hash(password, 10);

const [result] = await this.pool().execute<OkPacket>(
'INSERT INTO fines (user_id, transaction_id, amount, status) VALUES (?, ?, ?, ?)',
[user_id, transaction_id, amount, status],
);
return { id: result.insertId, user_id, transaction_id, amount, status };
}

async findById(id: number) {
const [rows] = await this.pool().execute<RowDataPacket[]>(
'SELECT * FROM fines WHERE fine_id = ? ',
[id],
);
return rows [0];
}

async getAll() {
const [rows] = await this.pool().execute<RowDataPacket[]>(
'SELECT * FROM fines',
);
return rows;
}

async updateFine(id: number, partial: { user_id?: string; transaction_id?: string; amount?: string; status?: string }) {
const fields: string[] = [];
const values: any[] = [];

if (partial.user_id) {
fields.push('user_id =?');
values.push(partial.user_id);
}

if (partial.transaction_id) {
fields.push('transaction_id = ?');
values.push(partial.transaction_id);
}

if (partial.amount) {
fields.push('amount =?');
values.push(partial.amount);
}

if (partial.status) {
fields.push('status =?');
values.push(partial.status);
}

if (fields.length === 0) return await this.findById(id);
values.push(id);
const sql = `UPDATE books SET ${fields.join(', ')} WHERE book_id = ?`;
await this.pool().execute(sql, values);
return this.findById(id);
}

async deleteBook(id: number) {
const [res] = await this.pool().execute<OkPacket>('DELETE FROM books WHERE book_id = ?', [id]);
return res.affectedRows > 0;
}
}