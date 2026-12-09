import { Module } from '@nestjs/common';
import { MembersController } from './members.controller';
import { MembersService } from './members.service';

/**
 * MembersModule
 * Domain pengelolaan data anggota perpustakaan.
 * Meng-export MembersService agar LoansModule dapat memvalidasi anggota.
 */
@Module({
  controllers: [MembersController],
  providers: [MembersService],
  exports: [MembersService],
})
export class MembersModule {}