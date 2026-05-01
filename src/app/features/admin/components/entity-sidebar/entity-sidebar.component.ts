import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { EntityConfig, EntityKey, EntityRecord, EntityStore } from '../../../../core/api.models';

@Component({
  selector: 'app-entity-sidebar',
  imports: [CommonModule],
  templateUrl: './entity-sidebar.component.html'
})
export class EntitySidebarComponent {
  @Input({ required: true }) entities: EntityConfig[] = [];
  @Input({ required: true }) selectedKey!: EntityKey;
  @Input({ required: true }) records: EntityStore = {};
  @Input({ required: true }) email = '';

  @Output() entitySelected = new EventEmitter<EntityKey>();
  @Output() logout = new EventEmitter<void>();

  recordsFor(entity: EntityConfig): EntityRecord[] {
    return this.records[entity.key] ?? [];
  }
}
