import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { Book } from './entities/book.entity';

/**
 * BooksService
 * Business logic modul Buku: menyimpan data buku (in-memory),
 * mencari, menambah buku, serta mengurangi/menambah stok.
 * Di-export oleh BooksModule agar dapat dipakai LoansModule.
 */
@Injectable()
export class BooksService {
  private readonly logger = new Logger(BooksService.name);
  private nextId = 3;

  private books: Book[] = [
    { id: 1, title: 'Clean Code', author: 'Robert C. Martin', isbn: '9780132350884', stock: 3 },
    { id: 2, title: 'Laskar Pelangi', author: 'Andrea Hirata', isbn: '9789793062792', stock: 1 },
  ];

  /** Mengembalikan semua buku */
  findAll(): Book[] {
    return this.books;
  }

  /** Mencari buku berdasarkan id, lempar 404 jika tidak ada */
  findOne(id: number): Book {
    const book = this.books.find((b) => b.id === id);
    if (!book) {
      throw new NotFoundException(`Buku dengan id ${id} tidak ditemukan`);
    }
    return book;
  }

  /** Menambah buku baru dengan validasi sederhana */
  create(data: Omit<Book, 'id'>): Book {
    if (!data.title || !data.author || !data.isbn) {
      throw new BadRequestException('title, author, dan isbn wajib diisi');
    }
    if (!Number.isInteger(data.stock) || data.stock < 0) {
      throw new BadRequestException('stock harus bilangan bulat >= 0');
    }

    const book: Book = {
      id: this.nextId++,
      title: data.title,
      author: data.author,
      isbn: data.isbn,
      stock: data.stock,
    };
    this.books.push(book);
    this.logger.log(`Buku baru ditambahkan: "${book.title}" (id ${book.id})`);
    return book;
  }

  /** Mengurangi stok 1 eksemplar (dipanggil saat buku dipinjam) */
  decreaseStock(id: number): Book {
    const book = this.findOne(id);
    if (book.stock <= 0) {
      throw new BadRequestException(`Stok buku "${book.title}" habis`);
    }
    book.stock -= 1;
    return book;
  }

  /** Menambah stok 1 eksemplar (dipanggil saat buku dikembalikan) */
  increaseStock(id: number): Book {
    const book = this.findOne(id);
    book.stock += 1;
    return book;
  }
}