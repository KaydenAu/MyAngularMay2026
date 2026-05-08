import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { SharedModules } from '../../shared/shared.module';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Api } from '../../services/api';
import { Data } from '../../services/data';
import { Ui } from '../../services/ui';

interface reportItem{
  title: string,
  category: string, 
  date: string
}

@Component({
  selector: 'app-reports',
  imports: [...SharedModules, RouterLink],
  templateUrl: './reports.html',
  styleUrl: './reports.scss',
})

export class Reports implements OnInit {
  public reportList: reportItem[] = [
    {title: 'Sample Report Title 1', category: 'Sample Category 3', date: '01/01/2078'},
    {title: 'Sample Report Title 2', category: 'Sample Category 2', date: '01/01/2018'},
    {title: 'Sample Report Title 3', category: 'Sample Category 1', date: '01/01/2028'},

  ];

  public dataSource: any = new MatTableDataSource(this.reportList);
  public displayColumns: string[] = ['no', 'title', 'date', 'actions'];

  constructor(
    private router: Router,
    private apiServices: Api,
    private uiServices: Ui,
    private cdr: ChangeDetectorRef,
    private dataService: Data,
    public activatedRoute: ActivatedRoute,
  ){};


  async onDelete(id: string){
    const confirmation = confirm('Are you sure you want to delete this item ?');
    
    if(confirmation){
      try {
        let res = await this.apiServices.httpDelete('/reports/delete/'+ id);
        if(res){
          // Put deletion logic here
          // Filter out the deleted item from the local array
          this.reportList = this.reportList.filter((item: any) => item.id !== id);
          // Update the MatTableDataSource data reference
          this.dataSource.data = this.reportList;
          this.cdr.detectChanges();
          this.uiServices.openSnackBar('Report deleted successfully', 'Ok');
        }        
      } catch(error) {
        console.log('Delete failed:', error);
        this.uiServices.openSnackBar('Failed to delete report', 'Ok');
      }
    }
  }


  onLogout(){
    this.dataService.removeStorage('TOKEN');
    this.dataService.removeStorage('USER');
    this.router.navigateByUrl('/login');
  };

  async ngOnInit(){
    try{
      let response: any = await this.apiServices.httpGet('/reports');
      console.log(response);
      this.reportList = response.data;
      this.dataSource = new MatTableDataSource(this.reportList);
      this.dataSource.data = this.dataSource.data.map((report: any) => ({...report}));
      this.cdr.detectChanges();
    } catch(err) {
      
    }
  };

}


