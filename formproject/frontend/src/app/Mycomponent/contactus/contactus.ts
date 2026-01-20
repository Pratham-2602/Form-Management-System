import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { AbstractControl, ValidationErrors } from '@angular/forms';


@Component({
  selector: 'app-contactus',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './contactus.html',
})
export class ContactusComponent implements OnInit {
  users: any[] = [];
  isEditMode = false;
  selectedUserId: number | null = null;

  contactForm!: FormGroup;

  resetForm() {
  this.contactForm.reset();
  this.isEditMode = false;
  this.selectedUserId = null;
}


  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.initForm();
    this.fetchUsers();
  }

  initForm() {
    this.contactForm = new FormGroup({
      firstName: new FormControl('', [Validators.required, Validators.minLength(3)]),
      lastName: new FormControl('', [Validators.required, Validators.minLength(3)]),
     email: new FormControl(
  '',
  [
    Validators.required,
    Validators.email,
    this.emailOnlyValidator.bind(this)
  ],
  [this.emailTakenValidator.bind(this)] // async validator
),


      notes: new FormControl(''),
      gender: new FormControl('', Validators.required),
      agree: new FormControl(false, Validators.requiredTrue)
    });
  }

  get f() {
    return this.contactForm.controls;
  }

  fetchUsers() {
    this.http.get<any[]>('http://localhost:3000/api/contact').subscribe({
      next: (data) => {
        this.users = data;
      },
      error: (err) => {
        console.error('❌ Error fetching users:', err);
      }
    });
  }

  onEdit(user: any) {
    this.isEditMode = true;
    this.selectedUserId = user.id;
    this.contactForm.patchValue({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      notes: user.notes,
      gender: user.gender,
      agree: true
    });
  }

  deleteUser(id: number) {
    this.http.delete(`http://localhost:3000/api/contact/${id}`).subscribe(() => {
      this.users = this.users.filter((u) => u.id !== id); // 👈 update view without reload
      alert('🗑️ User deleted!');
    });
  }

  onSubmit() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    const formData = this.contactForm.value;

    if (this.isEditMode && this.selectedUserId !== null) {
      this.http
        .put(`http://localhost:3000/api/contact/${this.selectedUserId}`, formData)
        .subscribe(() => {
          const index = this.users.findIndex((u) => u.id === this.selectedUserId);
          if (index !== -1) {
            this.users[index] = { ...formData, id: this.selectedUserId };
          }
          alert('✅ User updated!');
          this.resetForm();
        });
    } else {
      this.http.post<any>('http://localhost:3000/api/contact', formData).subscribe({
        next: (res) => {
          alert('✅ User added!');
          this.users.push({ ...formData, id: res.id || this.users.length + 1 });
          this.resetForm();
        },
        error: (err) => {
          alert('❌ Email already exists');
          console.error(err);
        }
      });
    }
  }

emailTakenValidator(control: AbstractControl): Promise<ValidationErrors | null> {
  return new Promise(resolve => {
    const email = control.value;

    if (!email) return resolve(null);

    this.http.get<{ exists: boolean; id?: number }>('http://localhost:3000/api/check-email', {
      params: { email }
    }).subscribe(
      res => {
        if (res.exists) {
          // Compare returned ID to selectedUserId
          if (this.isEditMode && res.id === this.selectedUserId) {
            resolve(null); // ✅ same user, allow it
          } else {
            resolve({ emailTaken: true }); // ❌ someone else has this email
          }
        } else {
          resolve(null); // ✅ not taken
        }
      },
      err => {
        console.error('Email check failed:', err);
        resolve(null); // allow in case of error
      }
    );
  });
}
emailOnlyValidator(control: FormControl): ValidationErrors | null {
  const email = control.value;
  if (!email) return null;

  // Check if it matches the Gmail pattern
  const pattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
  return pattern.test(email) ? null : { notEmail: true };
}


}
