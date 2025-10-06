import { Component, input, output } from '@angular/core';
import { Todo } from '../../modal/todos.types';
import { HighlightCompletedTodoDirective } from '../../directives/highlight-completed-todo.directive';
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-tode-item',
  imports: [HighlightCompletedTodoDirective, UpperCasePipe],
  templateUrl: './tode-item.component.html',
  styleUrl: './tode-item.component.scss'
})
export class TodeItemComponent {
  todo = input.required<Todo>();
  todoToggled = output<Todo>();

  todoClicked() {
    this.todoToggled.emit(this.todo());
  }
}
