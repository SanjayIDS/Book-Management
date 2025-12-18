import { Injectable } from "@nestjs/common";
import type { Repository } from "typeorm";
import { BookEntity } from "./entity/book.entity";
import { InjectRepository } from "@nestjs/typeorm";
import type { AddBookArgs } from "src/book/args/addBook.args";
import type { UpdateBookArgs } from "src/book/args/updateBook.args";

@Injectable()
export class BookService {

    constructor(@InjectRepository(BookEntity) public readonly bookRepo: Repository<BookEntity>) { }

    async findAllBooks(): Promise<BookEntity[]> {
        let books = await this.bookRepo.find();
        return books;
    }

    async findBookById(id: number): Promise<BookEntity | null> {
        let book = await this.bookRepo.findOne({ where: { id: id } })
        return book;
    }

    async deleteBook(id: number): Promise<string> {
        await this.bookRepo.delete(id)
        return "This book has been deleted";
    }

    async addBook(addBookArgs: AddBookArgs): Promise<string> {
        let book: BookEntity = new BookEntity();
        book.title = addBookArgs.title;
        book.price = addBookArgs.price;
        await this.bookRepo.save(book);
        return "Book has been added successfully";
    }

    async updateBook(updateBookArgs: UpdateBookArgs): Promise<string> {
        const book: BookEntity = await this.bookRepo.findOneOrFail({ where: { id: updateBookArgs.id } });
        if (updateBookArgs.title !== undefined) {
            book.title = updateBookArgs.title;
        }

        if (updateBookArgs.price !== undefined) {
            book.price = updateBookArgs.price;
        }

        await this.bookRepo.save(book);
        return "Book has been updated successfully";
    }
}