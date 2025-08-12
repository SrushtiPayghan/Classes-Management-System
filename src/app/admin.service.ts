import { Inject, Injectable } from '@angular/core';
import { Student } from './model/Student.model';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { Gallary } from './model/Gallary.model';
import { Course } from './model/Course.model';
@Injectable({
  providedIn: 'root'
})
export class AdminService {

  private apiurl="http://localhost:5242/api/ClassStudent";
  private apigallary="http://localhost:5242/api/ClassGallary";
  private apicourse="http://localhost:5242/api/ClassCourse";
  
  constructor(private http:HttpClient) { }

//  http = inject(HttpClient); 


  getStudents() {
    return this.http.get<Student[]>(this.apiurl);
  }

  addStudent(data: any) {
    return this.http.post<Student[]>(this.apiurl, data);
  }

  deleteStudent(id: any) {
    return this.http.delete<Student[]>(`${this.apiurl}/${id}`);
  }

  updateStudent(id:number,data:any) {
    return this.http.put<Student[]>(`${this.apiurl}/${id}`, data);
  }

  // ---------gallary curd------------
  
addgallery(data:any){
    return this.http.post<Gallary[]>(this.apigallary,data);
  }
  
getgallary(){
  return this.http.get<Gallary[]>(this.apigallary);
}

updategallary(id:number,data:any) {
    return this.http.put<Gallary[]>( `${this.apigallary}/${id}`, data);
  }

deletegallary(id:any){
    return this.http.delete<Gallary[]>(`${this.apigallary}/${id}`);
  }

// ---------course curd------------
addcgallery(data:any){
    return this.http.post<Course[]>(this.apicourse,data);
  }
  
getcgallary(){
  return this.http.get<Course[]>(this.apicourse);
}

updatecgallary(id:number,data:any) {
    return this.http.put<Course[]>( `${this.apicourse}/${id}`, data);
  }

deletecgallary(id:any){
    return this.http.delete<Course[]>(`${this.apicourse}/${id}`);
  }

}
