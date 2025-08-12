import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { User } from '../model/user.model';
@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.css']
})
export class SignUpComponent implements OnInit {

   Username = '';
  Password = '';
   showPassword = false;
  constructor(private http: HttpClient, private router: Router) { }
   togglePassword() {
    this.showPassword = !this.showPassword;
  }

  signup() {
    this.http.post<User>('http://localhost:5242/api/Auth/signup', {
    Username: this.Username,
  Password: this.Password
    }).subscribe(() => {
      alert('Signup successful');
      this.router.navigate(['/login']);
    }, () => alert('Signup failed'));
  }
  

  ngOnInit(): void {
  }

}
