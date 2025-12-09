import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [ FormsModule, CommonModule ],
  templateUrl: './admin-login.component.html',
  styleUrls: ['./admin-login.component.css']
})
export class AdminLoginComponent {
  username = '';
  password = '';

  constructor(private http: HttpClient, private router: Router) {}

  login() {
    const loginData = {
      username: this.username,
      password: this.password
    };

    this.http.post<any>('http://localhost/foodie-api/admin-login.php', loginData)
      .subscribe(response => {
        if (response.success) {
          this.router.navigate(['/admin-dashboard']);
        } else {
          alert('Login failed!');
        }
      }, error => {
        console.error('Server error:', error);
        alert('Server error. Please try again.');
      });
  }
}
