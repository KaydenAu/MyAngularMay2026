import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { Toolbar } from './components/toolbar/toolbar';
import { Data } from './services/data';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, MatButtonModule, Toolbar],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})

export class App implements OnInit {
    protected readonly title = signal('MyAngularMay2026');
    public pageTitle: string = "Home";

    constructor(private data: Data){};

    ngOnInit(): void {this.data.observeEvent().subscribe((data:any)=>{
      this.pageTitle = data  ;
    })
    }
}
