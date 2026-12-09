import { Module } from '@nestjs/common';
import { LoansController } from './loans.controller';
import { LoansService } from './loans.service';
import { BooksModule } from '../books/books.module';
import { MembersModule } from '../members/members.module';

/**
 * LoansModule
 * Domain peminjaman buku. Meng-import BooksModule dan MembersModule
 * untuk memakai BooksService & MembersService melalui dependency injection.
 */
@Module({
  imports: [BooksModule, MembersModule],
  controllers: [LoansController],
  providers: [LoansService],
})
export class LoansModule {}