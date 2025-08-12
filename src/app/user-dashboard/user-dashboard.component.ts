import { Component, OnInit } from '@angular/core';
import{ Router } from '@angular/router';
import { ViewEncapsulation } from '@angular/core';
@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.css'],
   encapsulation: ViewEncapsulation.None
})
export class UserDashboardComponent implements OnInit {


 

constructor(private router: Router) { }
 logout() {
  localStorage.removeItem('token');
   localStorage.removeItem('role');
  this.router.navigate(['/login']);
}

  ngOnInit(): void {
  }

}
