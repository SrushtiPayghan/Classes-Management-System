import { Component, OnInit,Inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { AdminService } from '../admin.service';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
@Component({
  selector: 'app-gallary-form',
  templateUrl: './gallary-form.component.html',
  styleUrls: ['./gallary-form.component.css']
})
export class GallaryFormComponent implements OnInit {
  imageUrl:string = "/assets/Images/"; // Default placeholder image
   fileToUpload: File | null = null;


  imageForm: FormGroup;
  constructor(private fd:FormBuilder,private admin:AdminService,private matdialog:MatDialog,
   private matRef:MatDialogRef<GallaryFormComponent>,
     @Inject(MAT_DIALOG_DATA) public data:any,) {
      this.imageForm = this.fd.group({
  image :new FormControl('', [Validators.required]),
  
 });
      }

      get image() {
    return this.imageForm.get('Image');
  }
 

  ngOnInit(): void {
      this.imageForm.patchValue(this.data);
  }

  handleFileInput(files: FileList) {
    if (files.length > 0) {
      this.fileToUpload = files[0];
      const reader = new FileReader();
      reader.onload = (event: any) => {
        this.imageUrl = event.target.result; // Set the image URL for preview
      };
      reader.readAsDataURL(this.fileToUpload);
    }
  }


OnSubmit() {
  if (!this.imageForm.valid) {
    alert('Please fill in all required fields.');
    return;
  }

  const formData = new FormData();
  formData.append('image', this.fileToUpload as Blob, this.fileToUpload?.name);

  if (this.data?.id) {
    // Update existing image
    this.admin.updategallary(this.data.id, formData).subscribe({
      next: (val: any) => {
        alert('Image Updated Successfully');
        this.matRef.close(true);
      },
      error: (err) => {
        alert('Update failed');
        console.error('Update error:', err);
      }
    });
  } else {
    // Add new image
    this.admin.addgallery(formData).subscribe({
      next: (val: any) => {
        alert('Image Added Successfully');
       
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
