import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { EntityConfig, EntityKey, EntityRecord, EntityStore } from '../../../../core/api.models';
import { EntityEditorComponent } from '../entity-editor/entity-editor.component';
import { EntitySidebarComponent } from '../entity-sidebar/entity-sidebar.component';
import { EntityTableComponent } from '../entity-table/entity-table.component';

@Component({
  selector: 'app-admin-shell',
  imports: [CommonModule, EntitySidebarComponent, EntityEditorComponent, EntityTableComponent],
  templateUrl: './admin-shell.component.html'
})
export class AdminShellComponent {
  @Input({ required: true }) entities: EntityConfig[] = [];
  @Input({ required: true }) selectedKey!: EntityKey;
  @Input({ required: true }) selectedEntity!: EntityConfig;
  @Input({ required: true }) records: EntityStore = {};
  @Input({ required: true }) entityForm!: UntypedFormGroup;
  @Input({ required: true }) editing: EntityRecord | null = null;
  @Input({ required: true }) loading = false;
  @Input({ required: true }) saving = false;
  @Input({ required: true }) error = '';
  @Input({ required: true }) success = '';
  @Input({ required: true }) email = '';

  @Output() entitySelected = new EventEmitter<EntityKey>();
  @Output() logout = new EventEmitter<void>();
  @Output() refresh = new EventEmitter<void>();
  @Output() save = new EventEmitter<void>();
  @Output() cancelEdit = new EventEmitter<void>();
  @Output() editRecord = new EventEmitter<EntityRecord>();
  @Output() removeRecord = new EventEmitter<EntityRecord>();
}
