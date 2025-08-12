import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Student } from '../model/Student.model';
import { MatDialog } from '@angular/material/dialog';
import { AdminService } from '../admin.service';
import { StudentFormComponent } from '../student-form/student-form.component';
@Component({
  selector: 'app-add-student',
  templateUrl: './add-student.component.html',
  styleUrls: ['./add-student.component.css']
})
export class AddStudentComponent implements OnInit {

  studentData : Student[]=[];
  constructor(private router: Router,private dialoug:MatDialog,private admin:AdminService) { }
   logout() {
    localStorage.removeItem('token');
     localStorage.removeItem('role');
    this.router.navigate(['/login']);
  }

  ngOnInit(): void {
    this.getData();
  }
  openDialog(){
     const dialogref = this.dialoug.open(StudentFormComponent,{
       width:'500px'
     });
     dialogref.afterClosed().subscribe({
      next : (val:any)=>{
      this.getData();
      }
     })
  }

   getData(){
    this.admin.getStudents().subscribe({
      next:(val:any)=>{
        this.studentData=val;
           this.studentData=val.reverse(); 
      },
    });
  }

   editForm(data:any){
    const matRef = this.dialoug.open(StudentFormComponent,{
      data,
      width:'450px'
    });
    matRef.afterClosed().subscribe({
      next:(val:any)=>{
        this.getData();
      }
    })
  }

  deleteRecord(id :any){
    this.admin.deleteStudent(id).subscribe({
      next : (val:any)=>{
        alert('Record Deleted Successfully');
        this.getData();
      }
    })
  }

}
