import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

export type AuthMode = 'signin' | 'signup';

export type AuthForm = FormGroup<{
  name: FormControl<string>;
  email: FormControl<string>;
  password: FormControl<string>;
}>;

@Component({
  selector: 'app-auth-page',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './auth-page.component.html'
})
export class AuthPageComponent {
  @Input({ required: true }) authForm!: AuthForm;
  @Input({ required: true }) authMode!: AuthMode;
  @Input({ required: true }) loading = false;
  @Input({ required: true }) error = '';
  @Input({ required: true }) success = '';

  @Output() authModeChange = new EventEmitter<AuthMode>();
  @Output() authenticate = new EventEmitter<void>();
}
