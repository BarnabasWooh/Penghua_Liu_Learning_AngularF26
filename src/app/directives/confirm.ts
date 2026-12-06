import { Directive, inject, input, output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';

@Directive({
  selector: '[appConfirm]',
  host: { '(click)': 'askConfirmation()' },
})
export class Confirm {
  question = input('Are you sure?', { alias: 'appConfirm' });
  confirmed = output<void>();

  private dialog = inject(MatDialog);

  // Emit only when the user confirms.
  askConfirmation(): void {
    this.dialog
      .open(ConfirmDialog, { data: { message: this.question() } })
      .afterClosed()
      .subscribe((ok) => {
        if (ok) this.confirmed.emit();
      });
  }
}
