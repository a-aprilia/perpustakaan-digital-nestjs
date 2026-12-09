/** Jenis keanggotaan perpustakaan */
export enum MemberType {
  MAHASISWA = 'MAHASISWA',
  DOSEN = 'DOSEN',
  UMUM = 'UMUM',
}

/** Kontrak data Anggota */
export interface Member {
  id: number;
  name: string;
  email: string;
  memberType: MemberType;
}