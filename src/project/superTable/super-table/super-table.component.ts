import {
  Component,
  Input,
  Output,
  EventEmitter,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule, Table } from 'primeng/table';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';

import { SuperTableConfig } from './super-table.types';

@Component({
  selector: 'superTable',
  standalone: true,
  imports: [CommonModule, TableModule, FormsModule, InputTextModule],
  templateUrl: './super-table.component.html',
  styleUrls: ['./super-table.component.scss'],
})
export class SuperTableComponent {
  @Input() config!: SuperTableConfig;
  @Input() data: any[] = [];

  @ViewChild('dt') table!: Table;

  // EVENTS
  @Output() pageChange = new EventEmitter<any>();
  @Output() sortChange = new EventEmitter<any>();
  @Output() filterChange = new EventEmitter<any>();
  @Output() selectionChange = new EventEmitter<any>();

  selectedRows: any[] = [];

  // handlers
  onPage(e: any) {
    this.pageChange.emit(e);
  }
  onSort(e: any) {
    this.sortChange.emit(e);
  }
  onFilter(e: any) {
    this.filterChange.emit(e);
  }
  onSelectionChange(e: any) {
    this.selectionChange.emit(e);
  }

  exportCSV() {
    this.table.exportCSV();
  }

  get visibleColumns() {
    return this.config.columns.filter((c) => c.visible !== false);
  }
}
