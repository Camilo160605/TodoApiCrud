import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
// IMPORTANTE: Cambia esto por tu componente de formulario de Todo
import { TodoAddEditComponent } from './todo-add-edit/todo-add-edit.component'; 
// IMPORTANTE: Cambia esto por tu servicio de Todo
import { TodoService } from './services/todo.service'; 
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { CoreService } from './core/core.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
  // Columnas actualizadas para la data de 'Todo'
  displayedColumns: string[] = [
    'id',
    'title',
    'description',
    'isCompleted',
    'priority',
    'dueAt',
    'action', // Columna de acciones (editar/borrar)
  ];
  dataSource!: MatTableDataSource<any>;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private _dialog: MatDialog,
    private _todoService: TodoService, // Servicio actualizado
    private _coreService: CoreService
  ) {}

  ngOnInit(): void {
    this.getTodoList(); // Método actualizado
  }

  openAddEditTodoForm() { // Método actualizado
    const dialogRef = this._dialog.open(TodoAddEditComponent); // Componente actualizado
    dialogRef.afterClosed().subscribe({
      next: (val) => {
        if (val) {
          this.getTodoList();
        }
      },
    });
  }

  getTodoList() { // Método actualizado
    this._todoService.getTodoList().subscribe({ // Servicio y método actualizado
      next: (res) => {
        // Asumiendo que la lista de Todos viene dentro de la propiedad 'data'
        this.dataSource = new MatTableDataSource(res.data); 
        this.dataSource.sort = this.sort;
        this.dataSource.paginator = this.paginator;        
      },
      error: console.log,
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  deleteTodo(id: number) { // Método actualizado
    this._todoService.deleteTodo(id).subscribe({ // Servicio y método actualizado
      next: (res) => {
        this._coreService.openSnackBar('Todo deleted!', 'done'); // Mensaje actualizado
        this.getTodoList();
      },
      error: console.log,
    });
  }

  openEditForm(data: any) {
    const dialogRef = this._dialog.open(TodoAddEditComponent, { // Componente actualizado
      data,
    });

    dialogRef.afterClosed().subscribe({
      next: (val) => {
        if (val) {
          this.getTodoList();
        }
      },
    });
  }
}