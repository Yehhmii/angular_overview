import { Component, inject, OnInit, signal } from '@angular/core';
import { Todo } from '../modal/todos.types';
import { TodosService } from '../services/todos.service';
import { catchError } from 'rxjs';
import { NgIf } from '@angular/common';
import { TodeItemComponent } from '../components/tode-item/tode-item.component';
import { FormsModule } from '@angular/forms';
import { FilterTodosPipe } from '../pipes/filter-todos.pipe';

@Component({
  selector: 'app-todos',
  imports: [TodeItemComponent, FormsModule, FilterTodosPipe],
  templateUrl: './todos.component.html',
  styleUrl: './todos.component.scss'
})
export class TodosComponent implements OnInit {
  todoService = inject(TodosService);
  todoItems = signal<Array<Todo>>([]);
  searchTerm = signal('')

  ngOnInit(): void {
    // Initialize or fetch todo items from the service
    // console.log(this.todoService.todoItems);
    // this.todoItems.set(this.todoService.todoItems);

    this.todoService.getTodosFromApi()
      .pipe(
        catchError((err) => {
          console.error('Error fetching todos:', err);
          return [];
        })
      )
      .subscribe((todos) => {
        this.todoItems.set(todos);
        console.log('Fetched todos:', todos);
      })
  }


  updateTodoItem(todoItem: Todo) {
    this.todoItems.update((todos) => {
     return todos.map((todo) => {
        if (todo.id === todoItem.id) {
          return { 
            ...todo, 
            completed: !todo.completed 
          };
        }
        return todo;
     })
    })
  }
}
