
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
} from "@nestjs/common";

import { BooksService } from "./books.service";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";

@Controller("books")
export class BooksController {
  constructor(private booksService: BooksService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  async getAll() {
    return this.booksService.getAll();
  }

  @UseGuards(JwtAuthGuard)
  @Get(":id")
  async getOne(@Param("id") id: string) {
    return this.booksService.findById(Number(id));
  }

  @Post()
  async create(
    @Body()
    body: {
      title: string;
      author: string;
      isbn: string;
      total_copies: number;
      available_copies: number;
    }
  ) {
    return this.booksService.createBook(
      body.title,
      body.author,
      body.isbn,
      String(body.total_copies),
      String(body.available_copies)
    );
  }

  @UseGuards(JwtAuthGuard)
  @Put(":id")
  async update(
    @Param("id") id: string,
    @Body() body: any
  ) {
    return this.booksService.updateBook(
      Number(id),
      body
    );
  }

  @UseGuards(JwtAuthGuard)
  @Delete(":id")
  async remove(@Param("id") id: string) {
    return this.booksService.deleteBook(Number(id));
  }
}
