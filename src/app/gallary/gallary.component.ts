import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdminService } from '../admin.service';
import { Gallary } from '../model/Gallary.model';
@Component({
  selector: 'app-gallary',
  templateUrl: './gallary.component.html',
  styleUrls: ['./gallary.component.css']
})
export class GallaryComponent implements OnInit {

    gallaryData: Gallary[] = [];
  constructor(private router: Router,private admin:AdminService) { }
 logout() {
  localStorage.removeItem('token');
   localStorage.removeItem('role');
  this.router.navigate(['/login']);
}
  ngOnInit(): void {
      this.getData();
   
  }

   getData() {
    this.admin.getgallary().subscribe({
      next: (val: any) => {
        this.gallaryData = val;
      },
      error: (err: any) => {
        console.error('Error fetching data:', err);
      }
    });
  }

 

}
