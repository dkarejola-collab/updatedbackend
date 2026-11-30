import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { BooksService } from './books.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('books')
export class BooksController {
constructor(private booksService: BooksService) {}

// Get all books (protected)
@UseGuards (JwtAuthGuard)
@Get()
async getAll() {
return this.booksService.getAll();
}

// Get single book by id (protected)
@UseGuards (JwtAuthGuard)
@Get(':id')
async getOne(@Param('id') id: string) {
return this.booksService.findById(+id);
}

// Create book (open - for demo)
@Post()
async create(@Body() body: { title: string; author: string, isbn: string, total_copies: string, available_copies: string }) {
return this.booksService.createBook(body.title, body.author, body.isbn, body.total_copies, body.available_copies);
}

// Update book (protected)

@UseGuards(JwtAuthGuard)
@Put(':id')
async update(@Param('id') id: string, @Body() body: any) {
  return this.booksService.updateBook(+id, body);
}


// Delete book (protected)

@UseGuards(JwtAuthGuard)
@Delete(':id')
async remove(@Param('id') id: string) {
  return this.booksService.deleteBook(+id);
}

}