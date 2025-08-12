import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { User } from '../model/user.model';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
   Username = '';
  Password = '';
   showPassword = false;

  constructor(private http: HttpClient, private router: Router) { }
  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  login() {
   this.http.post<User>('http://localhost:5242/api/Auth/login', {
  username: this.Username,
  password: this.Password
}).subscribe(res => {
  localStorage.setItem('token', 'loggedin');
localStorage.setItem('role', res.role ?? 'user'); //new line
  if (res.role === 'admin') this.router.navigate(['/admin-dashboard']);
  else this.router.navigate(['/user-dashboard']);
}, () => alert('Login failed'));
  }

 
  ngOnInit(): void {
  }

}
