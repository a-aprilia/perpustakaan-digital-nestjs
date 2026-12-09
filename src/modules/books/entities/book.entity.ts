/**
 * Kontrak data Buku.
 * stock = jumlah eksemplar yang tersedia untuk dipinjam.
 */
export interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string;
  stock: number;
}