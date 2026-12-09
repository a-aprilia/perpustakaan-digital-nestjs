import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { BooksService } from '../books/books.service';
import { MembersService } from '../members/members.service';
import { Loan } from './entities/loan.entity';

/** Batas maksimal buku yang boleh dipinjam bersamaan oleh satu member */
const MAX_ACTIVE_LOANS = 3;

/**
 * LoansService
 * Business logic peminjaman: membuat peminjaman, mengembalikan buku,
 * dan menampilkan peminjaman aktif per member.
 * Menggunakan BooksService & MembersService yang di-inject lintas modul.
 */
@Injectable()
export class LoansService {
  private readonly logger = new Logger(LoansService.name);
  private loans: Loan[] = [];
  private nextId = 1;

  // DI lintas modul: instance singleton yang sama dengan modul asalnya
  constructor(
    private readonly booksService: BooksService,
    private readonly membersService: MembersService,
  ) {}

  /** Mengembalikan semua riwayat peminjaman */
  findAll(): Loan[] {
    return this.loans;
  }

  /** [Bonus] Peminjaman aktif (belum dikembalikan) milik satu member */
  findActiveByMember(memberId: number): Loan[] {
    this.membersService.findOne(memberId); // 404 jika member tidak ada
    return this.loans.filter(
      (l) => l.memberId === memberId && l.returnDate === null,
    );
  }

  /** Membuat peminjaman baru dengan validasi lengkap */
  create(bookId: number, memberId: number): Loan {
    // Validasi 1: input wajib berupa angka bulat
    if (!Number.isInteger(bookId) || !Number.isInteger(memberId)) {
      throw new BadRequestException('bookId dan memberId wajib berupa bilangan bulat');
    }

    // Validasi 2 & 3: member dan buku harus ada (404 dari service asal)
    const member = this.membersService.findOne(memberId);
    const book = this.booksService.findOne(bookId);

    // Validasi 4: stok buku harus > 0
    if (book.stock <= 0) {
      this.logger.warn(`Peminjaman ditolak: stok "${book.title}" habis`);
      throw new BadRequestException(`Stok buku "${book.title}" habis`);
    }

    // Validasi 5 [Bonus]: maksimal 3 buku aktif per member
    const activeLoans = this.findActiveByMember(memberId);
    if (activeLoans.length >= MAX_ACTIVE_LOANS) {
      this.logger.warn(`Peminjaman ditolak: ${member.name} sudah mencapai batas`);
      throw new BadRequestException(
        `${member.name} sudah meminjam ${MAX_ACTIVE_LOANS} buku. Kembalikan salah satu terlebih dahulu`,
      );
    }

    this.booksService.decreaseStock(bookId);

    const loan: Loan = {
      id: this.nextId++,
      bookId,
      memberId,
      loanDate: new Date().toISOString(),
      returnDate: null,
    };
    this.loans.push(loan);
    this.logger.log(`${member.name} meminjam "${book.title}" (loan id ${loan.id})`);
    return loan;
  }

  /** [Bonus] Mengembalikan buku: isi returnDate dan tambah stok kembali */
  returnBook(loanId: number): Loan {
    const loan = this.loans.find((l) => l.id === loanId);
    if (!loan) {
      throw new NotFoundException(`Peminjaman dengan id ${loanId} tidak ditemukan`);
    }
    if (loan.returnDate !== null) {
      throw new BadRequestException(`Peminjaman id ${loanId} sudah dikembalikan`);
    }

    loan.returnDate = new Date().toISOString();
    const book = this.booksService.increaseStock(loan.bookId);
    this.logger.log(`Buku "${book.title}" dikembalikan (loan id ${loan.id})`);
    return loan;
  }
}