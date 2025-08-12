import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AdminService } from '../admin.service';
import { Router } from '@angular/router';
import { GallaryFormComponent } from '../gallary-form/gallary-form.component';
import { Gallary } from '../model/Gallary.model';
@Component({
  selector: 'app-add-gallary',
  templateUrl: './add-gallary.component.html',
  styleUrls: ['./add-gallary.component.css']
})
export class AddGallaryComponent implements OnInit {

    gallaryData : Gallary [] =[];
  constructor(private router: Router,private dialoug:MatDialog,private admin:AdminService) { }
  logout() {
    localStorage.removeItem('token');
     localStorage.removeItem('role');
    this.router.navigate(['/login']);
  }

  ngOnInit(): void {
     this.getData();
    console.log(this.gallaryData);
  }

   getData() {
    this.admin.getgallary().subscribe({
      next: (val: any) => {
        this.gallaryData = val;
        this.gallaryData=val.reverse(); 
      },
      error: (err: any) => {
        console.error('Error fetching data:', err);
      }
    });
  }
  // editForm(data:any){
  //   const matRef = this.dialoug.open(GallaryFormComponent,{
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
  this.admin.deletegallary(id).subscribe({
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
       const dialogref = this.dialoug.open(GallaryFormComponent,{
         width:'500px'
       });
       dialogref.afterClosed().subscribe({
        next : (val:any)=>{
        this.getData();
        }
       })
    }

}
