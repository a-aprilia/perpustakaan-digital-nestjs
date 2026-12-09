import { Module } from '@nestjs/common';
import { BooksController } from './books.controller';
import { BooksService } from './books.service';

/**
 * BooksModule
 * Domain pengelolaan data buku.
 * Meng-export BooksService agar LoansModule dapat memvalidasi
 * keberadaan buku dan mengubah stok.
 */
@Module({
  controllers: [BooksController],
  providers: [BooksService],
  exports: [BooksService],
})
export class BooksModule {}