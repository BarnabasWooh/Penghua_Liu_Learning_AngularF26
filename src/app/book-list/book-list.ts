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

@Component({
  imports: [
    BookListItem,
    RouterLink,
    DecimalPipe,
    Confirm,
    MatCardModule,
    MatButtonModule,
    MatProgressBarModule
  ],
  selector: 'app-book-list',
  styleUrl: './book-list.css',
  templateUrl: './book-list.html',
})
export class BookList {
  private bookService = inject(BookService);
  // Read the loading state.
  loading = this.bookService.loading;
  bookList = this.bookService.bookList;

  booksWithDescription = this.bookService.booksWithDescription;

  booksWithDescriptionCount = this.bookService.booksWithDescriptionCount;

  fantasyBookCount = this.bookService.fantasyBookCount;

  apiBaseUrl = this.bookService.apiBaseUrl;

  onChildAction(event: BookEvent) {
    this.bookService.removeBook(event.id);
}
// Delete a book from the local list
  deleteBook(id: string | number): void{
    this.bookService.removeBook(id);
  }
}
