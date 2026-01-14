import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { Book } from './entities/book.entity';

@Injectable()
export class BooksService {
  // Giả lập Database bằng mảng
  private books: Book[] = [];
  private idCounter = 1; // Biến đếm để tự tăng ID

  // Create: Thêm sách mới
  create(createBookDto: CreateBookDto): Book {
    const newBook: Book = {
      id: this.idCounter++,
      ...createBookDto,
    };
    this.books.push(newBook);
    return newBook;
  }

  // FindAll: Lấy danh sách
  findAll(): Book[] {
    return this.books;
  }

  // FindOne: Lấy 1 cuốn theo ID
  findOne(id: number): Book {
    const book = this.books.find((b) => b.id === id);
    if (!book) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }
    return book;
  }

  // Update: Cập nhật thông tin
  update(id: number, updateData: Partial<CreateBookDto>): Book {
    const bookIndex = this.books.findIndex((b) => b.id === id);
    if (bookIndex === -1) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }

    // Cập nhật dữ liệu mới vào dữ liệu cũ
    const updatedBook = { ...this.books[bookIndex], ...updateData };
    this.books[bookIndex] = updatedBook;
    return updatedBook;
  }

  // Delete: Xóa sách
  remove(id: number): boolean {
    const bookIndex = this.books.findIndex((b) => b.id === id);
    if (bookIndex === -1) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }
    this.books.splice(bookIndex, 1);
    return true;
  }
}