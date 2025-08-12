import { Component, Inject, OnInit } from '@angular/core';
import { FormGroup,FormControl,Validators } from '@angular/forms';
import { AdminService } from '../admin.service';
import { MatDialog,MatDialogRef,MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.css']
})
export class StudentFormComponent implements OnInit {

  studentForm:FormGroup;

  constructor(private adminservice:AdminService,private matdialog:MatDialog,
    private matRef: MatDialogRef<StudentFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any ) {
      
      this.studentForm=new FormGroup({
        fullname : new FormControl('',[Validators.required]),
        email : new FormControl('',[Validators.required,Validators.email]),
        mobilenumber : new FormControl('',[Validators.required,Validators.pattern('^[0-9]{10}$')]),
        adharnumber : new FormControl('',[Validators.required,Validators.pattern('^[0-9]{12}$')]),
        subject : new FormControl('',[Validators.required]),
        dateofbirth : new FormControl('',[Validators.required]),
        fees : new FormControl('',[Validators.required])
      });
     }

  ngOnInit(): void {
      this.studentForm.patchValue(this.data);
  }
   
  get fullname() {
    return this.studentForm.get('fullname');
  }
  get email() {
    return this.studentForm.get('email');
  }
  get mobilenumber() {
    return this.studentForm.get('mobilenumber');
  }
  get adharnumber() {
    return this.studentForm.get('adharnumber');
  }
  get subject() {
    return this.studentForm.get('subject');
  }
  get dateofbirth() {
    return this.studentForm.get('dateofbirth');
  }
  get fees() {
    return this.studentForm.get('fees');
  }

  studentFormSubmit() {
  if (this.data && this.data.id) {
    const updateData = { ...this.studentForm.value, id: this.data.id };
    this.adminservice.updateStudent(this.data.id, updateData).subscribe({
      next: (val: any) => {
        alert('Record Updated Successfully');
        this.matRef.close(true);
      },
      error: (err) => {
        alert('Update failed');
        console.error('Update error:', err);
      }
    });
  } else {
    this.adminservice.addStudent(this.studentForm.value).subscribe({
      next: (val: any) => {
        alert('Record Added Successfully');
        this.matdialog.closeAll();
      },
      error: (err) => {
        alert('Add failed');
        console.error('Add error:', err);
      }
    });
  }
}
}
