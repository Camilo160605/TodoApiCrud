import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  constructor(private _http: HttpClient) {}

  addTodo(data: any): Observable<any> {
    return this._http.post('https://todoapitest.juansegaliz.com/Todos', data);
  }

  updateTodo(id: number, data: any): Observable<any> {
    return this._http.put(`https://todoapitest.juansegaliz.com/Todos/${id}`, data);
  }

  getTodoList(): Observable<any> {
    return this._http.get('https://todoapitest.juansegaliz.com/Todos');
  }

  deleteTodo(id: number): Observable<any> {
    return this._http.delete(`https://todoapitest.juansegaliz.com/Todos/${id}`);
  }
}
