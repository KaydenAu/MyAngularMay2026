import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Router } from '@angular/router';
import { Data } from '../../services/data';

interface ToolBarItem{
  route: string,
  title: string
}

@Component({
  selector: 'app-toolbar',
  imports: [MatToolbarModule, MatButtonModule],
  templateUrl: './toolbar.html',
  styleUrl: './toolbar.scss',
})

export class Toolbar {
  public ToolBarItemsList: ToolBarItem[] = [
    {route:'/home'      , title: 'Home'},
    {route:'/calculator', title: 'Calculator'},
    {route:'/todo'      , title: 'Todo'},
    {route:'/reports'   , title: 'Reports'}
  ];

  constructor(private router: Router, private data: Data){};

  navigatePage(item: any){
    this.router.navigateByUrl(item.route);
    this.data.publishEvent(item.title);
  };

}


