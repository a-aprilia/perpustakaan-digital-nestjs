/**
 * Kontrak data Peminjaman.
 * returnDate bernilai null selama buku belum dikembalikan (peminjaman aktif).
 */
export interface Loan {
  id: number;
  bookId: number;
  memberId: number;
  loanDate: string;
  returnDate: string | null;
}