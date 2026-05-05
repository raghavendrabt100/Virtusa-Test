export interface SuperTableColumn {
  field: string;
  header: string;

  sortable?: boolean;
  filter?: boolean;

  type?: 'text' | 'number' | 'date' | 'boolean' | 'custom';

  width?: string;
  frozen?: boolean;

  styleFn?: (row: any) => any;

  visible?: boolean;
}

export interface SuperTableConfig {
  columns: SuperTableColumn[];

  paginator?: boolean;
  rows?: number;
  rowsPerPageOptions?: number[];

  sortMode?: 'single' | 'multiple';

  globalFilter?: boolean;

  selectionMode?: 'single' | 'multiple' | 'checkbox';

  scrollable?: boolean;
  scrollHeight?: string;

  resizableColumns?: boolean;
  columnResizeMode?: 'fit' | 'expand';

  reorderableColumns?: boolean;

  stripedRows?: boolean;
  showGridlines?: boolean;

  editable?: boolean;
  editMode?: 'cell' | 'row';

  exportCSV?: boolean;

  loading?: boolean;
}
