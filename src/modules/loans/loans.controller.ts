import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { LoansService } from './loans.service';
import type { Loan } from './entities/loan.entity';

/** Bentuk body request pembuatan peminjaman */
interface CreateLoanDto {
  bookId: number;
  memberId: number;
}

/**
 * LoansController
 * Menangani HTTP request untuk resource /loans.
 */
@Controller('loans')
export class LoansController {
  constructor(private readonly loansService: LoansService) {}

  /** GET /loans: semua riwayat peminjaman */
  @Get()
  findAll(): Loan[] {
    return this.loansService.findAll();
  }

  /** [Bonus] GET /loans/member/:memberId/active: peminjaman aktif per member */
  @Get('member/:memberId/active')
  findActiveByMember(@Param('memberId', ParseIntPipe) memberId: number): Loan[] {
    return this.loansService.findActiveByMember(memberId);
  }

  /** POST /loans: buat peminjaman baru */
  @Post()
  create(@Body() dto: CreateLoanDto): Loan {
    return this.loansService.create(dto.bookId, dto.memberId);
  }

  /** [Bonus] PATCH /loans/:id/return: kembalikan buku */
  @Patch(':id/return')
  returnBook(@Param('id', ParseIntPipe) id: number): Loan {
    return this.loansService.returnBook(id);
  }
}