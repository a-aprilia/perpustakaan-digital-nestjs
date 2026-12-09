import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { BooksService } from './books.service';
import type { Book } from './entities/book.entity';

/**
 * BooksController
 * Menangani HTTP request untuk resource /books.
 * Hanya bertugas routing; business logic ada di BooksService.
 */
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  /** GET /books: daftar semua buku */
  @Get()
  findAll(): Book[] {
    return this.booksService.findAll();
  }

  /** GET /books/:id: detail satu buku */
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Book {
    return this.booksService.findOne(id);
  }

  /** POST /books: tambah buku baru */
  @Post()
  create(@Body() body: Omit<Book, 'id'>): Book {
    return this.booksService.create(body);
  }
}