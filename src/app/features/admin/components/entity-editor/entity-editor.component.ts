import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ReactiveFormsModule, UntypedFormGroup } from '@angular/forms';
import { EntityConfig, EntityRecord, EntityStore, FieldConfig } from '../../../../core/api.models';

@Component({
  selector: 'app-entity-editor',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './entity-editor.component.html'
})
export class EntityEditorComponent {
  @Input({ required: true }) entity!: EntityConfig;
  @Input({ required: true }) form!: UntypedFormGroup;
  @Input({ required: true }) records: EntityStore = {};
  @Input({ required: true }) editing: EntityRecord | null = null;
  @Input({ required: true }) saving = false;

  @Output() save = new EventEmitter<void>();
  @Output() cancelEdit = new EventEmitter<void>();

  optionsFor(field: FieldConfig): EntityRecord[] {
    return field.optionsKey ? this.records[field.optionsKey] ?? [] : [];
  }

  optionLabel(option: EntityRecord, field: FieldConfig): string {
    const preferred = field.optionLabel ? option[field.optionLabel] : undefined;
    return String(preferred ?? option['name'] ?? option['title'] ?? option['ref'] ?? option['email'] ?? `#${option.id ?? ''}`);
  }

  inputType(field: FieldConfig): string {
    if (field.type === 'textarea' || field.type === 'select' || field.type === 'multiselect') {
      return 'text';
    }

    return field.type;
  }

  invalid(fieldKey: string): boolean {
    const control = this.form.get(fieldKey);
    return Boolean(control?.invalid && (control.dirty || control.touched));
  }
}
