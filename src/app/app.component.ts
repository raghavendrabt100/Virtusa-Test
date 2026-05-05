import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SuperTableComponent, SuperTableConfig } from '../project/superTable';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, SuperTableComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  modes = ['Basic', 'Pagination', 'Sorting', 'Filtering'];
  selectedMode = 'Basic';

  tableConfig!: SuperTableConfig;
  tableData: any[] = [];

  constructor() {
    this.loadMode('Basic');
  }

  loadMode(mode: string) {
    this.selectedMode = '';

    setTimeout(() => {
      this.selectedMode = mode;

      if (mode === 'Basic') {
        this.tableConfig = {
          columns: [
            { field: 'name', header: 'Name' },
            { field: 'country', header: 'Country' },
          ],
        };

        this.tableData = [
          { name: 'John', country: 'USA' },
          { name: 'Raj', country: 'India' },
        ];
      }

      if (mode === 'Pagination') {
        this.tableConfig = {
          columns: [
            { field: 'name', header: 'Name' },
            { field: 'country', header: 'Country' },
          ],
          paginator: true,
          rows: 5,
        };

        this.tableData = Array.from({ length: 20 }).map((_, i) => ({
          name: 'User ' + i,
          country: 'India',
        }));
      }

      if (mode === 'Sorting') {
        this.tableConfig = {
          columns: [
            { field: 'name', header: 'Name', sortable: true },
            { field: 'country', header: 'Country', sortable: true },
          ],
          sortMode: 'multiple',
        };

        this.tableData = [
          { name: 'Zara', country: 'UK' },
          { name: 'Amit', country: 'India' },
        ];
      }

      if (mode === 'Filtering') {
        this.tableConfig = {
          columns: [
            { field: 'name', header: 'Name', filter: true },
            { field: 'country', header: 'Country', filter: true },
          ],
          globalFilter: true,
          paginator: true,
        };

        this.tableData = [
          { name: 'John', country: 'USA' },
          { name: 'Raj', country: 'India' },
        ];
      }
    }, 0);
  }
}
