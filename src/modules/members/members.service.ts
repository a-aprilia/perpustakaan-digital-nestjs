import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { Member, MemberType } from './entities/member.entity';

/**
 * MembersService
 * Business logic modul Anggota: menyimpan data anggota (in-memory),
 * mencari, dan menambah anggota baru.
 * Di-export oleh MembersModule agar dapat dipakai LoansModule.
 */
@Injectable()
export class MembersService {
  private readonly logger = new Logger(MembersService.name);
  private nextId = 3;

  private members: Member[] = [
    { id: 1, name: 'Andi Wijaya', email: 'andi@example.com', memberType: MemberType.MAHASISWA },
    { id: 2, name: 'Siti Rahma', email: 'siti@example.com', memberType: MemberType.DOSEN },
  ];

  /** Mengembalikan semua anggota */
  findAll(): Member[] {
    return this.members;
  }

  /** Mencari anggota berdasarkan id, lempar 404 jika tidak ada */
  findOne(id: number): Member {
    const member = this.members.find((m) => m.id === id);
    if (!member) {
      throw new NotFoundException(`Member dengan id ${id} tidak ditemukan`);
    }
    return member;
  }

  /** Menambah anggota baru dengan validasi sederhana */
  create(data: Omit<Member, 'id'>): Member {
    if (!data.name || !data.email) {
      throw new BadRequestException('name dan email wajib diisi');
    }
    if (!Object.values(MemberType).includes(data.memberType)) {
      throw new BadRequestException(
        `memberType harus salah satu dari: ${Object.values(MemberType).join(', ')}`,
      );
    }

    const member: Member = {
      id: this.nextId++,
      name: data.name,
      email: data.email,
      memberType: data.memberType,
    };
    this.members.push(member);
    this.logger.log(`Member baru terdaftar: ${member.name} (id ${member.id})`);
    return member;
  }
}