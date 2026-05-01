import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, UntypedFormControl, UntypedFormGroup, ValidatorFn, Validators } from '@angular/forms';
import { catchError, finalize, forkJoin, of, switchMap } from 'rxjs';
import { AuthService } from './core/auth.service';
import { EntityApiService } from './core/entity-api.service';
import { EntityConfig, EntityKey, EntityRecord, EntityStore, EntityValue, FieldConfig } from './core/api.models';
import { AdminShellComponent } from './features/admin/components/admin-shell/admin-shell.component';
import { ENTITY_CONFIGS } from './features/admin/config/entity.config';
import { AuthMode, AuthPageComponent } from './features/auth/auth-page.component';

@Component({
  selector: 'app-root',
  imports: [AuthPageComponent, AdminShellComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  readonly auth = inject(AuthService);
  private readonly api = inject(EntityApiService);

  readonly entities: EntityConfig[] = ENTITY_CONFIGS;
  readonly selectedKey = signal<EntityKey>('products');
  readonly records = signal<EntityStore>({});
  readonly editing = signal<EntityRecord | null>(null);
  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly authLoading = signal(false);
  readonly error = signal('');
  readonly success = signal('');
  readonly authMode = signal<AuthMode>('signin');

  readonly authForm = new FormGroup({
    name: new FormControl('', { nonNullable: true }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required] })
  });

  entityForm = new UntypedFormGroup({});

  constructor() {
    this.resetEntityForm();
  }

  ngOnInit(): void {
    this.auth.restoreSession();

    if (this.auth.isAuthenticated()) {
      this.refreshAll();
    }
  }

  setAuthMode(mode: AuthMode): void {
    this.authMode.set(mode);
    this.clearMessages();
  }

  authenticate(): void {
    if (this.authForm.invalid) {
      this.authForm.markAllAsTouched();
      return;
    }

    const formValue = this.authForm.getRawValue();
    if (this.authMode() === 'signup' && !formValue.name.trim()) {
      this.error.set('Name is required.');
      return;
    }

    const credentials = {
      email: formValue.email.trim(),
      password: formValue.password
    };

    const request =
      this.authMode() === 'signup'
        ? this.auth.signup({ name: formValue.name.trim(), ...credentials }).pipe(switchMap(() => this.auth.signin(credentials)))
        : this.auth.signin(credentials);

    this.authLoading.set(true);
    this.clearMessages();

    request.pipe(finalize(() => this.authLoading.set(false))).subscribe({
      next: () => {
        this.success.set('Signed in.');
        this.refreshAll();
      },
      error: (error: unknown) => this.error.set(this.errorMessage(error))
    });
  }

  logout(): void {
    this.auth.logout();
    this.records.set({});
    this.editing.set(null);
    this.resetEntityForm();
    this.clearMessages();
  }

  selectedEntity(): EntityConfig {
    const selected = this.entities.find((entity) => entity.key === this.selectedKey());
    return selected ?? this.entities[0];
  }

  selectEntity(key: EntityKey): void {
    this.selectedKey.set(key);
    this.editing.set(null);
    this.resetEntityForm();
    this.clearMessages();
  }

  refreshAll(): void {
    if (!this.auth.isAuthenticated()) {
      return;
    }

    this.loading.set(true);
    this.clearMessages();

    const requests = this.entities.map((entity) =>
      this.api.list(entity.endpoint).pipe(
        catchError((error: unknown) => {
          this.error.set(this.errorMessage(error));
          return of([] as EntityRecord[]);
        })
      )
    );

    forkJoin(requests)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe((results) => {
        const next: EntityStore = {};
        this.entities.forEach((entity, index) => {
          next[entity.key] = results[index] ?? [];
        });
        this.records.set(next);
        if (!this.error()) {
          this.success.set('Data refreshed.');
        }
      });
  }

  save(): void {
    if (this.entityForm.invalid) {
      this.entityForm.markAllAsTouched();
      return;
    }

    const config = this.selectedEntity();
    const payload = this.buildPayload(config);
    const current = this.editing();
    const request =
      current?.id == null
        ? this.api.create(config.endpoint, payload)
        : this.api.update(config.endpoint, current.id, payload);

    this.saving.set(true);
    this.clearMessages();

    request
      .pipe(
        switchMap(() => this.api.list(config.endpoint)),
        finalize(() => this.saving.set(false))
      )
      .subscribe({
        next: (items) => {
          this.records.update((store) => ({ ...store, [config.key]: items }));
          this.success.set(`${config.singular} saved.`);
          this.editing.set(null);
          this.resetEntityForm();
        },
        error: (error: unknown) => this.error.set(this.errorMessage(error))
      });
  }

  edit(row: EntityRecord): void {
    this.editing.set(row);
    this.resetEntityForm(row);
    this.clearMessages();
  }

  cancelEdit(): void {
    this.editing.set(null);
    this.resetEntityForm();
  }

  remove(row: EntityRecord): void {
    const id = row.id;
    if (id == null || !globalThis.confirm(`Delete ${this.describeRecord(row)}?`)) {
      return;
    }

    const config = this.selectedEntity();
    this.saving.set(true);
    this.clearMessages();

    this.api
      .delete(config.endpoint, id)
      .pipe(
        switchMap(() => this.api.list(config.endpoint)),
        finalize(() => this.saving.set(false))
      )
      .subscribe({
        next: (items) => {
          this.records.update((store) => ({ ...store, [config.key]: items }));
          this.success.set(`${config.singular} deleted.`);
          if (this.editing()?.id === id) {
            this.cancelEdit();
          }
        },
        error: (error: unknown) => this.error.set(this.errorMessage(error))
      });
  }

  private resetEntityForm(row?: EntityRecord): void {
    const controls: Record<string, UntypedFormControl> = {};

    for (const field of this.selectedEntity().fields) {
      controls[field.key] = new UntypedFormControl(this.initialValue(field, row), this.validatorsFor(field));
    }

    this.entityForm = new UntypedFormGroup(controls);
  }

  private initialValue(field: FieldConfig, row?: EntityRecord): EntityValue {
    const value = row?.[field.key];
    if (Array.isArray(value)) {
      return [...value];
    }

    if (value != null) {
      return value;
    }

    if (field.type === 'multiselect') {
      return [];
    }

    if (field.type === 'date') {
      return new Date().toISOString().slice(0, 10);
    }

    if (field.type === 'number' && field.required) {
      return 0;
    }

    return '';
  }

  private validatorsFor(field: FieldConfig): ValidatorFn[] {
    const validators: ValidatorFn[] = [];
    if (field.required) {
      validators.push(Validators.required);
    }
    if (field.type === 'email') {
      validators.push(Validators.email);
    }
    if (field.type === 'number') {
      validators.push(Validators.min(0));
    }
    return validators;
  }

  private buildPayload(config: EntityConfig): EntityRecord {
    const raw = this.entityForm.getRawValue() as Record<string, unknown>;
    const payload: EntityRecord = {};

    for (const field of config.fields) {
      const value = raw[field.key];

      if (field.type === 'number' || field.type === 'select') {
        payload[field.key] = value === '' || value == null ? null : Number(value);
        continue;
      }

      if (field.type === 'multiselect') {
        const values = Array.isArray(value) ? value : [];
        payload[field.key] = values.map((item) => Number(item));
        continue;
      }

      payload[field.key] = typeof value === 'string' ? value.trim() : (value as EntityValue);
    }

    return payload;
  }

  private describeRecord(row: EntityRecord): string {
    return String(row['name'] ?? row['title'] ?? row['ref'] ?? row['email'] ?? `#${row.id ?? ''}`);
  }

  private clearMessages(): void {
    this.error.set('');
    this.success.set('');
  }

  private errorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 0) {
        return 'Cannot reach the Spring API at http://localhost:8081.';
      }

      const body = error.error as { message?: string; error?: string } | string | null;
      if (typeof body === 'string') {
        return body;
      }

      return body?.message ?? body?.error ?? `Request failed with status ${error.status}.`;
    }

    return 'Unexpected error.';
  }
}
