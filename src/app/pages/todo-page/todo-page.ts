import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { SharedModules } from '../../shared/shared.module';
import { Add } from '../../components/add/add';
import { MatDialog } from '@angular/material/dialog';
import { ConvertPipe } from '../../pipes/convert-pipe';
import { Data } from '../../services/data';

interface TodoItem{
  title: string,
  selected: boolean
}

@Component({
  selector: 'app-todo-page',
  imports: [...SharedModules, ConvertPipe],
  templateUrl: './todo-page.html',
  styleUrl: './todo-page.scss',
})

export class TodoPage implements OnInit {
  // public todoList: TodoItem[] = [
  //   {title: 'Do Homework', selected: true},
  //   {title: 'Wash Clothes', selected: false},
  //   {title: 'Buy Groceries', selected: false}
  // ];
  public todoList: TodoItem[] = [];

  ngOnInit(){
    const data: any = this.dataService.loadStorage('TODO') || [];
    this.todoList = data;
  }

  constructor(
    public dialog: MatDialog,
    private cdr: ChangeDetectorRef,
    private dataService: Data
  ){};

  onSelected(index: number){
    this.todoList[index].selected = !this.todoList[index].selected;
    this.dataService.saveStorage('TODO',this.todoList);
  };

  onAdd(){
    const dialogRef = this.dialog.open(Add);
    dialogRef.afterClosed().subscribe((result: any) => {
      if(result){
        this.todoList.push({ title: result, selected: false});
        this.dataService.saveStorage('TODO',this.todoList);
        this.cdr.detectChanges();
      }
    });
  };

  onDelete(index: number){
    let confirmation = confirm('Are you sure you want to delete this item ?');
    if(confirmation){
      this.todoList.splice(index, 1);
    };
  };

  onClear(){
    let confirmation = confirm('Are you sure you want to clear the todo list ?');
    if(confirmation){
      this.todoList = [];
      this.dataService.saveStorage('TODO',this.todoList);
    };
  };

  onEdit(index: number){
    const todoItem = this.todoList[index];
    const dialogRef = this.dialog.open(Add, {
      data: { title: todoItem.title }
    });
    dialogRef.afterClosed().subscribe((result: any) => {
      if(result){
        this.todoList[index].title = result;
        this.dataService.saveStorage('TODO',this.todoList);
        this.cdr.detectChanges();
      }
    });
  };
}
