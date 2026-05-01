import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { EntityConfig, EntityRecord, EntityStore, EntityValue, FieldConfig } from '../../../../core/api.models';

@Component({
  selector: 'app-entity-table',
  imports: [CommonModule],
  templateUrl: './entity-table.component.html'
})
export class EntityTableComponent {
  @Input({ required: true }) entity!: EntityConfig;
  @Input({ required: true }) records: EntityStore = {};
  @Input({ required: true }) editing: EntityRecord | null = null;
  @Input({ required: true }) loading = false;

  @Output() edit = new EventEmitter<EntityRecord>();
  @Output() remove = new EventEmitter<EntityRecord>();

  recordsFor(entity: EntityConfig): EntityRecord[] {
    return this.records[entity.key] ?? [];
  }

  columnLabel(entity: EntityConfig, column: string): string {
    const field = entity.fields.find((item) => item.key === column);
    if (field) {
      return field.label;
    }

    return column
      .replace(/Ids$/, '')
      .replace(/Id$/, '')
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (value) => value.toUpperCase());
  }

  displayValue(entity: EntityConfig, row: EntityRecord, column: string): string {
    const value = row[column];
    const field = entity.fields.find((item) => item.key === column);

    if (field?.optionsKey && field.type === 'multiselect') {
      const ids = Array.isArray(value) ? value : [];
      return ids.length > 0 ? ids.map((id) => this.relatedLabel(field, id)).join(', ') : '-';
    }

    if (field?.optionsKey) {
      return this.relatedLabel(field, value);
    }

    if (value == null || value === '') {
      return '-';
    }

    if (typeof value === 'number' && ['price', 'salary'].includes(column)) {
      return value.toFixed(2);
    }

    return Array.isArray(value) ? value.join(', ') : String(value);
  }

  private optionLabel(option: EntityRecord, field: FieldConfig): string {
    const preferred = field.optionLabel ? option[field.optionLabel] : undefined;
    return String(preferred ?? option['name'] ?? option['title'] ?? option['ref'] ?? option['email'] ?? `#${option.id ?? ''}`);
  }

  private relatedLabel(field: FieldConfig, value: EntityValue): string {
    if (!field.optionsKey || value == null || value === '') {
      return '-';
    }

    const id = Number(value);
    const match = (this.records[field.optionsKey] ?? []).find((item) => item.id === id);
    if (!match) {
      return `#${id}`;
    }

    return this.optionLabel(match, field);
  }
}
