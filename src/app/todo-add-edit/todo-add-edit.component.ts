import { Component, Inject, OnInit } from '@angular/core';
// Importa Validators para hacer campos obligatorios
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { CoreService } from '../core/core.service';
import { TodoService } from '../services/todo.service';
// ... otros imports
@Component({
  selector: 'app-todo-add-edit', // Selector corregido
  templateUrl: './todo-add-edit.component.html',
  styleUrls: ['./todo-add-edit.component.scss'],
})
export class TodoAddEditComponent implements OnInit {
  todoForm: FormGroup; // Renombrado de empForm a todoForm

  // Array para el dropdown de Prioridad
  priorities: { value: number; viewValue: string }[] = [
    { value: 1, viewValue: 'Low' },
    { value: 2, viewValue: 'Medium' },
    { value: 3, viewValue: 'High' },
  ];

  constructor(
    private _fb: FormBuilder,
    private _todoService: TodoService, // Renombrado de _empService a _todoService
    private _dialogRef: MatDialogRef<TodoAddEditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _coreService: CoreService
  ) {
    // Definición del formulario actualizada para 'Todo'
    this.todoForm = this._fb.group({
      title: ['', Validators.required], // Campo obligatorio
      description: [''],
      priority: [null],
      dueAt: [null],
      isCompleted: [false], // Valor por defecto
    });
  }

  ngOnInit(): void {
    // Esto llenará el formulario con la data del 'Todo' si estamos editando
    this.todoForm.patchValue(this.data);
  }

  onFormSubmit() {
    if (this.todoForm.valid) {
      if (this.data) {
        // Lógica de Actualizar (Update)
        this._todoService
          .updateTodo(this.data.id, this.todoForm.value) // Método de servicio actualizado
          .subscribe({
            next: (val: any) => {
              this._coreService.openSnackBar('Todo detail updated!'); // Mensaje actualizado
              this._dialogRef.close(true);
            },
            error: (err: any) => {
              console.error(err);
            },
          });
      } else {
        // Lógica de Añadir (Add)
        this._todoService.addTodo(this.todoForm.value).subscribe({ // Método de servicio actualizado
          next: (val: any) => {
            this._coreService.openSnackBar('Todo added successfully'); // Mensaje actualizado
            this._dialogRef.close(true);
          },
          error: (err: any) => {
            console.error(err);
          },
        });
      }
    }
  }
}