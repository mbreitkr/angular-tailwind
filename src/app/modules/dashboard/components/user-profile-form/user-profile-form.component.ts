import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormValidationMessagesComponent } from 'src/app/shared/components/form-validation-messages/form-validation-messages.component';
import { passwordMismatchValidator } from 'src/app/shared/directives/matching-password-validator.directive';

interface UserProfileForm {
  firstName: FormControl<string>;
  lastName: FormControl<string>;
  email: FormControl<string>;
  newPassword: FormControl<string | null>;
  confirmPassword: FormControl<string | null>;
}

interface UserProfileData {
  firstName: string;
  lastName: string;
  email: string;
  newPassword: string | null;
  confirmPassword: string | null;
}

@Component({
  selector: 'app-user-profile-form',
  imports: [ReactiveFormsModule, FormValidationMessagesComponent],
  templateUrl: './user-profile-form.component.html',
  styleUrl: './user-profile-form.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserProfileFormComponent {
  private initialFormState: UserProfileData = {
    firstName: 'Test',
    lastName: 'Person',
    email: 'test.email@example.com',
    newPassword: null,
    confirmPassword: null,
  };

  protected userProfileForm = new FormGroup<UserProfileForm>(
    {
      firstName: new FormControl(this.initialFormState.firstName, {
        validators: [Validators.required, Validators.maxLength(30)],
        nonNullable: true,
      }),
      lastName: new FormControl(this.initialFormState.lastName, {
        validators: [Validators.required, Validators.maxLength(30)],
        nonNullable: true,
      }),
      email: new FormControl(this.initialFormState.email, {
        validators: [Validators.required, Validators.email],
        nonNullable: true,
      }),
      newPassword: new FormControl(this.initialFormState.newPassword, {
        validators: [
          Validators.required,
          Validators.minLength(8),
          Validators.maxLength(20),
          // Validators.pattern('/[a-zA-Z]*/'),
        ],
      }),
      confirmPassword: new FormControl(this.initialFormState.confirmPassword, { validators: [Validators.required] }),
    },
    { validators: passwordMismatchValidator },
  );

  onSubmit(): void {
    this.userProfileForm.markAllAsTouched();
    console.log(this.userProfileForm);
    console.log(this.userProfileForm.get('newPassword'));
    if (!this.userProfileForm.valid) return;

    const formData: UserProfileData = this.userProfileForm.getRawValue();

    alert('Form submitted!');
    console.log(formData);
    this.userProfileForm.reset();
  }
}
