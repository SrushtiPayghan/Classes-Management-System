import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AdminService } from '../admin.service';
import { Router } from '@angular/router';
import { Course } from '../model/Course.model';
import { CoursesFormComponent } from '../courses-form/courses-form.component';
@Component({
  selector: 'app-add-courses',
  templateUrl: './add-courses.component.html',
  styleUrls: ['./add-courses.component.css']
})
export class AddCoursesComponent implements OnInit {

   courseData : Course [] =[];
  constructor(private router: Router,private dialoug:MatDialog,private admin:AdminService) { }

   logout() {
    localStorage.removeItem('token');
     localStorage.removeItem('role');
    this.router.navigate(['/login']);
  }

  ngOnInit(): void {
     this.getData();
    console.log(this.courseData);
  }
  getData() {
      this.admin.getcgallary().subscribe({
        next: (val: any) => {
          this.courseData = val;
          this.courseData=val.reverse(); 
        },
        error: (err: any) => {
          console.error('Error fetching data:', err);
        }
      });
    }
    // editForm(data:any){
    //   const matRef = this.dialoug.open(CoursesFormComponent,{
    //     data,
    //     width:'450px'
    //   });
    //   matRef.afterClosed().subscribe({
    //     next:(val:any)=>{
    //       this.getData();
    //     }
    //   })
    // }
    deleteRecord(id: any) {
    console.log('Deleting record with id:', id); // Debug log
    this.admin.deletecgallary(id).subscribe({
      next: (val: any) => {
        alert('Image Deleted Successfully');
        this.getData();
      },
      error: (err: any) => {
        console.error('Delete error:', err);
      }
    });
  }
  
  
    openDialog(){
         const dialogref = this.dialoug.open(CoursesFormComponent,{
           width:'500px'
         });
         dialogref.afterClosed().subscribe({
          next : (val:any)=>{
          this.getData();
          }
         })
      }
  
  

}
