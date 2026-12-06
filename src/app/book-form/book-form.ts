import {Component, inject, input, effect, computed, viewChild, ElementRef, afterNextRender} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from "@angular/forms";
import {BookService} from '../services/book';
import { Router, RouterLink } from "@angular/router";
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
// Validator for whitespace
function noWhitespace(control: AbstractControl): ValidationErrors | null {
  const value = control.value as string;

  if (value.trim() === '') {
    return { whitespace: true };
  }

  return null;
}

function nameAuthorValidator(control: AbstractControl): ValidationErrors | null {
  const name = control.get('name')?.value as string;
  const author = control.get('author')?.value as string;

  if (name && author && name.trim().toLowerCase() === author.trim().toLowerCase()) {
    return { sameNameAuthor: true };
  }

  return null;
}

@Component({
  imports: [ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
  RouterLink],
  selector: 'app-book-form',
  styleUrl: './book-form.scss',
  templateUrl: './book-form.html',
})
export class BookForm {
  private fb = inject(FormBuilder);
  private bookService = inject  (BookService);
  private router = inject (Router);
  private snackBar = inject(MatSnackBar);
  private firstField = viewChild<ElementRef<HTMLInputElement>>('firstField');

  // Add optional tag to add and remove rows.
  protected tags = this.fb.array([
    this.fb.nonNullable.control('')
  ]);
  // Add an input tag
  protected addTag(): void {
    this.tags.push(this.fb.nonNullable.control(''));
  }
// Add a  tag to remove
  protected removeTag(index: number): void {
    this.tags.removeAt(index);
  }

  id = input<string>();
  protected isEditMode = computed(() => this.id() !== undefined);

  protected onSubmit(): void {
    if (this.bookForm.invalid) {
      return;
    }

    const formValue = this.bookForm.getRawValue();
    const currentId = this.id();

    if (currentId !== undefined) {
      console.log('Edit ID:', currentId);
      console.log('Book found:', this.bookService.getBook(currentId));
      const existingBook = this.bookService.getBook(currentId);

      if (!existingBook) {
        return;
      }

      this.bookService.updateBook({
        ...existingBook,
        ...formValue
      });
      this.snackBar.open('Book updated', 'OK', { duration: 2000 });
      this.router.navigate(['/books', currentId]);
    } else {
      const id = this.bookService.nextId();

      this.bookService.addBook({ id, ...formValue });
      this.snackBar.open('Book added', 'OK', { duration: 2000 });

      this.bookForm.reset();
      this.router.navigate(['/books', id]);
    }
  }
  // Available book categories.
  protected categories = [
    'Christian',
    'Fiction',
    'Fantasy',
    'Romance',
    'Dystopian',
    'Non-fiction',
    'Other'
  ];
  protected bookForm = this.fb.nonNullable.group({
    name: ['', [
      Validators.required,
      Validators.minLength(2),
      noWhitespace
    ]],
    author: ['', Validators.required],
    category: [''],
    description: [''],
    tags: this.tags
  }, { validators: nameAuthorValidator });

  constructor() {
    effect(() => {
      const id = this.id();

      if (id === undefined) {
        return;
      }

      const book = this.bookService.getBook(id);

      if (book) {
        this.tags.clear();

        for (const tag of book.tags ?? []) {
          this.tags.push(this.fb.nonNullable.control(tag));
        }

        this.bookForm.patchValue(book);
      }
    });
// Focus after rendering because the input must exist in the DOM
    afterNextRender(() => {
      this.firstField()?.nativeElement.focus();
    });

  }
}
