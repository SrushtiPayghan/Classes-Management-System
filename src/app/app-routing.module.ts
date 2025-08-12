import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { SignUpComponent } from './sign-up/sign-up.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { UserDashboardComponent } from './user-dashboard/user-dashboard.component';
import { AdminGuard } from './admin.guard';
import { UserGuard } from './user.guard';
import { AboutComponent } from './about/about.component';
import { GallaryComponent } from './gallary/gallary.component';
import { CoursesComponent } from './courses/courses.component';
import { ContactComponent } from './contact/contact.component';
import { AddStudentComponent } from './add-student/add-student.component';
import { StudentFormComponent } from './student-form/student-form.component';
import { AddGallaryComponent } from './add-gallary/add-gallary.component';
import { GallaryFormComponent } from './gallary-form/gallary-form.component';
import { CoursesFormComponent } from './courses-form/courses-form.component';
import { AddCoursesComponent } from './add-courses/add-courses.component';



const routes: Routes = [
  
 { 
  path: '',
   redirectTo: 'login',
    pathMatch: 'full'
   }, 

  { 
    path: 'login', 
    component: LoginComponent 
  },         

  {
     path: 'signup',
      component: SignUpComponent 
    },

  { 
    path: 'admin-dashboard',
     component: AdminDashboardComponent, 
     canActivate: [AdminGuard]
     },

  { 
    path: 'user-dashboard', 
    component: UserDashboardComponent,
     canActivate: [UserGuard]
     },
   {
    path:'about',
    component:AboutComponent
   }  ,
   {
    path:'gallery',
    component:GallaryComponent
   },
   {
    path:'home',
    component:UserDashboardComponent
   },
   {
    path:'courses',
    component:CoursesComponent
   },
   {
    path:'contact',
    component:ContactComponent
   },
   {
    path:'add-student',
    component:AddStudentComponent
   },
   {
    path:'studentform',
    component:StudentFormComponent
   },
   {
    path:'add-gallery',
    component:AddGallaryComponent
   },
   {
    path:'gallaryform',
    component:GallaryFormComponent
   },
   {
    path:'add-courses',
    component:AddCoursesComponent
   },
   {
    path:'coursesform',
    component:CoursesFormComponent
   }

];

@NgModule({
  imports: [RouterModule.forRoot(routes, { enableTracing: true })],
  exports: [RouterModule]
})
export class AppRoutingModule {


 }
