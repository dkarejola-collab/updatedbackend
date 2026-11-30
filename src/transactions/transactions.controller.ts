import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('transactions')
export class TransactionsController {
constructor(private transactionsService: TransactionsService) {}

// Get all transactions (protected)
@UseGuards (JwtAuthGuard)
@Get()
async getAll() {
return this.transactionsService.getAll();
}

// Get single transaction by id (protected)
@UseGuards (JwtAuthGuard)
@Get(':id')
async getOne(@Param('id') id: string) {
return this.transactionsService.findById(+id);
}

// Create transaction (open - for demo)
@Post()
async create(@Body() body: { user_id: number; book_id: number, borrow_date: number, due_date: number, return_date: number }) {
return this.transactionsService.createTransaction(body.user_id, body.book_id, body.borrow_date, body.due_date, body.return_date);
}

// Update transaction (protected)
@UseGuards (JwtAuthGuard)
@Put(':id')
async update(@Param('id') id: string, @Body() body: any) {
return this.transactionsService.updateTransaction(+id, body);
}

// Delete transaction (protected)
@UseGuards(JwtAuthGuard)
@Delete(':id')
async remove(@Param('id') id: string) {
return this.transactionsService.deleteTransaction(+id);
}
}