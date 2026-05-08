import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home-page',
  imports: [FormsModule],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export class HomePage {
  public name: string = 'Ali bin Abu';
  public inputText: string = '';
  btnClick(){
    this.name = this.inputText;
  };
}
