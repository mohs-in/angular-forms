// import { Component, ViewChild } from '@angular/core';
// import { UserService } from '../services/user-service';
// import { User } from '../interfaces/users';
// import { FormsModule, NgForm } from '@angular/forms';
// import { CommonModule } from '@angular/common';
// import { HttpClient, HttpClientModule } from '@angular/common/http';
// import { NgModel } from '@angular/forms';
// @Component({
//   selector: 'app-form',
//   standalone: true,
//   imports: [FormsModule, CommonModule, HttpClientModule],
//   templateUrl: './form.html',
//   styleUrl: './form.css',
// })
// export class Form {
//   successMessage: string = '';
//   addressCharCount: number = 0;
//   nameInput: any;
//   constructor(private userservice: UserService) {}
//   users: User[] = [];
//   ngOnInit() {
//     this.getUsers();
//   }
//   getUsers() {
//     this.userservice.getUsers().subscribe((data: User[]) => {
//       console.log(data);
//       this.users = data;
//     });
//   }
//   updateCharCount(event: any): void {
//     this.addressCharCount = event.target.value.length;
//   }

//   resetForm(form: NgForm): void {
//     // Reset the form to its pristine state
//     form.resetForm();

//     // Clear any success message
//     this.successMessage = '';

//     // Optional: Set focus to the first input field
//     setTimeout(() => {
//       const firstInput = document.querySelector(
//         'input[name="name"]'
//       ) as HTMLElement;
//       if (firstInput) {
//         firstInput.focus();
//       }
//     }, 0);
//   }

//   addUser(user: User): void {
//     // Send data to JSON Server
//     this.userservice.addUser(user).subscribe({
//       next: (response) => {
//         console.log('User added successfully', response);
//         this.successMessage = 'User registered successfully!';
//       },
//       error: (error) => {
//         console.error('Error adding user:', error);
//       },
//     });
//   }
//   showPassword: boolean = false;
//   togglePasswordVisibility(): void {
//     this.showPassword = !this.showPassword;
//   }
//   age: number | null = null;
//   errorMessage: string = '';
//   validateAge() {
//     if (this.age === null || isNaN(this.age)) {
//       this.errorMessage = 'enter valid age';
//       return;
//     }
//     if (this.age < 0 || this.age > 150) {
//       this.errorMessage = 'enter valid age';
//     } else {
//       this.errorMessage = '';
//     }
//   }
// }

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';

interface FormField {
  label: string;
  datakey: string;
  type: string;
  required: boolean;
  validation?: {
    minlength?: number;
    maxlength?: number;
  };
  options?: Array<{ key: string; value: string }>;
}

@Component({
  selector: 'app-form',
  templateUrl: './form.html',
  styleUrls: ['./form.css'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
})
export class Form implements OnInit {
  employeeForm!: FormGroup;
  formFields: FormField[] = [
    {
      label: 'Employee Name',
      datakey: 'name',
      type: 'textbox',
      required: true,
      validation: {
        minlength: 3,
        // : true,
        maxlength: 10,
      },
    },
    {
      label: 'Employee phone',
      datakey: 'name',
      type: 'textbox',
      required: true,
      validation: {
        minlength: 3,
        // : true,
        maxlength: 10,
      },
    },

    {
      label: 'Employee Adress',
      datakey: 'address',
      required: true,
      type: 'textarea',
      validation: {
        minlength: 10,
        maxlength: 30,
      },
    },
    {
      label: 'Employee Gender',
      datakey: 'gender',
      required: true,
      type: 'dropdown',
      options: [
        { key: 'Male', value: 'male' },
        { key: 'Female', value: 'female' },
      ],
    },
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.createForm();
  }

  createForm(): void {
    const formGroup: { [key: string]: any } = {};

    this.formFields.forEach((field) => {
      const validators = [];

      if (field.required) {
        validators.push(Validators.required);
      }

      if (field.validation) {
        if (field.validation.minlength) {
          validators.push(Validators.minLength(field.validation.minlength));
        }
        if (field.validation.maxlength) {
          validators.push(Validators.maxLength(field.validation.maxlength));
        }
      }

      formGroup[field.datakey] = ['', validators];
    });

    this.employeeForm = this.fb.group(formGroup);
  }

  onSubmit(): void {
    if (this.employeeForm.valid) {
      console.log('Form submitted successfully!', this.employeeForm.value);
      // Process form data here
    } else {
      this.markFormGroupTouched(this.employeeForm);
      console.log('Please fix the errors in the form');
    }
  }

  // Helper method to mark all controls as touched
  markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach((key) => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }

  // Helper method to check if a field has errors
  hasError(controlName: string, errorName: string): boolean {
    const control = this.employeeForm.get(controlName);
    return !!control?.touched && !!control?.hasError(errorName);
  }

  // Safe getter for form controls
  getControl(fieldName: string) {
    return this.employeeForm.get(fieldName);
  }
}
