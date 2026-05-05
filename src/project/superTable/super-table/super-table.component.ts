import {
  Component,
  Input,
  Output,
  EventEmitter,
  ViewChild,
  OnInit,
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { TableModule, Table } from 'primeng/table';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { MultiSelectModule } from 'primeng/multiselect';
import { ContextMenuModule, ContextMenu } from 'primeng/contextmenu';
import { MenuItem } from 'primeng/api';

import { SuperTableConfig } from './super-table.types';

@Component({
  selector: 'superTable',
  standalone: true,
  imports: [
    CommonModule,
    TableModule,
    FormsModule,
    InputTextModule,
    ButtonModule,
    MultiSelectModule,
    ContextMenuModule,
  ],
  templateUrl: './super-table.component.html',
  styleUrls: ['./super-table.component.scss'],
})
export class SuperTableComponent implements OnInit {
  @Input() config!: SuperTableConfig;
  @Input() data: any[] = [];

  @ViewChild('dt') table!: Table;
  @ViewChild('cm') cm!: ContextMenu;

  @Output() pageChange = new EventEmitter<any>();
  @Output() sortChange = new EventEmitter<any>();
  @Output() filterChange = new EventEmitter<any>();
  @Output() selectionChange = new EventEmitter<any>();

  selectedRows: any[] | any = [];
  cols: any[] = [];

  globalFilterValue: string = '';

  contextMenuItems: MenuItem[] = [
    { label: 'View', icon: 'pi pi-eye' },
    { label: 'Delete', icon: 'pi pi-trash' },
  ];

  ngOnInit() {
    this.cols = [...this.config.columns];
  }

  // SAFE DEFAULTS
  get rows() {
    return this.config.rows ?? 10;
  }

  get sortMode() {
    return this.config.sortMode ?? 'single';
  }

  get resizeMode() {
    return this.config.columnResizeMode ?? 'fit';
  }

  get visibleColumns() {
    if (this.config.columnToggle) return this.cols;
    return this.config.columns.filter((c) => c.visible !== false);
  }

  // EVENTS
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

  // =========================
  // 🔥 FIXED GLOBAL FILTER
  // =========================

  applyGlobalFilter(event: Event, table: Table) {
    const value = (event.target as HTMLInputElement).value;
    this.globalFilterValue = value;

    table.filterGlobal(value, 'contains');

    // FIX pagination reset
    table.first = 0;
  }

  clearGlobal(table: Table) {
    this.globalFilterValue = '';
    table.clear();
    table.first = 0;
  }
}
