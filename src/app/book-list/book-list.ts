import {Component, inject} from '@angular/core';
import {BookListItem} from '../book-list-item/book-list-item';
import { BookEvent} from '../shared/model/book';
import {BookService} from '../services/book';
import { RouterLink } from '@angular/router';
import {DecimalPipe} from '@angular/common';
import { Highlight } from '../directives/highlight';
import {Confirm} from '../directives/confirm';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  imports: [
    BookListItem,
    RouterLink,
    DecimalPipe,
    Confirm,
    MatCardModule,
    MatButtonModule,
    MatProgressBarModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
  ],
  selector: 'app-book-list',
  styleUrl: './book-list.css',
  templateUrl: './book-list.html',
})
export class BookList {
  private bookService = inject(BookService);
  private snackBar = inject(MatSnackBar);
  // Read the loading state.
  loading = this.bookService.loading;
  bookList = this.bookService.bookList;
  // Read the pagination state.
  query = this.bookService.query;
  pageIndex = this.bookService.pageIndex;
  pageSize = this.bookService.pageSize;
  total = this.bookService.total;

  apiBooks = this.bookService.apiBooks;
  myBooks = this.bookService.myBooks;
  booksWithDescription = this.bookService.booksWithDescription;

  booksWithDescriptionCount = this.bookService.booksWithDescriptionCount;

  fantasyBookCount = this.bookService.fantasyBookCount;

  apiBaseUrl = this.bookService.apiBaseUrl;

  onChildAction(event: BookEvent) {
    this.bookService.removeBook(event.id);
}
// Delete the book and display a message.
  deleteBook(id: string | number): void {
    this.bookService.removeBook(id);
    this.snackBar.open('Book deleted', 'OK', { duration: 2000 });
  }
  // A new search starts from the first page.
  protected search(value: string): void {
    this.query.set(value);
    this.pageIndex.set(0);
    this.bookService.load();
  }

// Load the selected page.
  protected onPage(e: PageEvent): void {
    this.pageIndex.set(e.pageIndex);
    this.pageSize.set(e.pageSize);
    this.bookService.load();
  }
}
