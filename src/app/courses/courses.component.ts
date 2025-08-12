import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdminService } from '../admin.service';
import { Course } from '../model/Course.model';
@Component({
  selector: 'app-courses',
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.css']
})
export class CoursesComponent implements OnInit {

    courseyData: Course[] = [];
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
    this.admin.getcgallary().subscribe({
      next: (val: any) => {
        this.courseyData = val;
      },
      error: (err: any) => {
        console.error('Error fetching data:', err);
      }
    });
  }

}
