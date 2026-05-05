import { TemplateRef } from '@angular/core';

export interface SuperTableColumn {
  field: string;
  header: string;
  sortable?: boolean;
  filter?: boolean;
  visible?: boolean;
  styleFn?: (row: any) => any;
  template?: TemplateRef<any>;
}

export interface SuperTableConfig {
  columns: SuperTableColumn[];

  paginator?: boolean;
  rows?: number;
  rowsPerPageOptions?: number[];

  sortMode?: 'single' | 'multiple';

  globalFilter?: boolean;

  selectionMode?: 'single' | 'multiple' | 'checkbox';

  resizableColumns?: boolean;
  columnResizeMode?: 'fit' | 'expand';

  reorderableColumns?: boolean;

  stripedRows?: boolean;
  showGridlines?: boolean;

  exportCSV?: boolean;
  loading?: boolean;

  columnToggle?: boolean;
  contextMenu?: boolean;

  emptyMessage?: string;
}
