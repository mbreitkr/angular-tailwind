import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { AbstractControl } from '@angular/forms';

@Component({
  selector: 'app-form-validation-messages',
  imports: [],
  templateUrl: './form-validation-messages.component.html',
  styleUrl: './form-validation-messages.component.css',
})
export class FormValidationMessagesComponent<T = unknown> {
  readonly formFieldControl = input<AbstractControl<T> | null>();
  readonly minLength = input(8);
  readonly maxLength = input(20);
}
