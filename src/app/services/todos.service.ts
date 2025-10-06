import { inject, Injectable } from '@angular/core';
import { Todo } from '../modal/todos.types';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TodosService {
  http = inject(HttpClient);
  todoItems: Array<Todo> = [
    {
      userId: 1,
      completed: false,
      title: 'Buy groceries',
      id: 1
    },
    {
      userId: 2,
      completed: true,
      title: 'Walk the dog',
      id: 2
    },
    {
      userId: 3,
      completed: false,
      title: 'Read a book',
      id: 3
    },
  ];

  getTodosFromApi() {
    const url = `https://jsonplaceholder.typicode.com/todos`;
    return this.http.get<Array<Todo>>(url);
  }

  constructor() { }
}
