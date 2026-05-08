import { CanActivateFn, Router } from '@angular/router';
import { Data } from '../services/data';
import { inject } from '@angular/core';
import { Ui } from '../services/ui';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router)    ;
  const dataService = inject(Data) ;
  const uiService = inject(Ui)     ;

  let token = dataService.loadStorage('TOKEN');
  
  if(token) {
    return true;
  } else {
    router.navigateByUrl('/login');
    uiService.openSnackBar('Please login to access this page');  
    return false
  }

};
