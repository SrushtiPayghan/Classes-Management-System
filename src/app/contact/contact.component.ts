import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnInit {

  constructor(private router: Router) { }
   logout() {
  localStorage.removeItem('token');
   localStorage.removeItem('role');
  this.router.navigate(['/login']);
}

  ngOnInit(): void {
  }

}
