import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';

interface FormField {
  label: string;
  datakey: string;
  type: string;
  required: boolean;
  placeholder?: string;
  validation?: {
    minlength?: number;
    maxlength?: number;
    pattern?: string;
    min?: number;
    max?: number;
    patternMessage?: string;
  };
  options?: Array<{ key: string; value: string }>;
}

@Component({
  selector: 'app-practice',
  imports: [ReactiveFormsModule, NgFor, NgIf],
  templateUrl: './practice.html',
  styleUrl: './practice.css',
  standalone: true,
  host: { ngSkipHydration: 'true' },
})
export class Practice implements OnInit {
  employeeForm!: FormGroup;
  formFields: FormField[] = [
    {
      label: 'Employee Name',
      datakey: 'name',
      type: 'textbox',
      required: true,
      placeholder: 'Enter full name',
      validation: {
        minlength: 3,
        maxlength: 50,
        pattern: "^[a-zA-Z\\s\\-']+$",
        patternMessage:
          'Name can only contain letters, spaces, hyphens, and apostrophes',
      },
    },
    {
      label: 'Phone Number',
      datakey: 'phone',
      type: 'textbox',
      required: true,
      placeholder: 'Enter 10-digit phone number',
      validation: {
        pattern: '^[0-9]{10}$',
        patternMessage: 'Please enter a valid 10-digit phone number',
      },
    },
    {
      label: 'Age',
      datakey: 'age',
      type: 'number',
      required: true,
      placeholder: 'Enter age',
      validation: {
        min: 18,
        max: 65,
        patternMessage: 'Age must be between 18 and 65',
      },
    },
    {
      label: 'Password',
      datakey: 'password',
      type: 'password',
      required: true,
      placeholder: 'Enter password',
      validation: {
        minlength: 8,
        maxlength: 20,
        pattern:
          '^(?=.*[A-Za-z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$',
        patternMessage:
          'Password must include at least one letter, one number, and one special character',
      },
    },

    {
      label: 'Gender',
      datakey: 'gender',
      required: true,
      type: 'dropdown',
      options: [
        { key: 'Male', value: 'male' },
        { key: 'Female', value: 'female' },
        { key: 'Other', value: 'other' },
        { key: 'Prefer not to say', value: 'not_specified' },
      ],
    },
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.createForm();
  }
  createForm() {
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
        if (field.validation.pattern) {
          validators.push(Validators.pattern(field.validation.pattern));
        }
        if (field.validation.min !== undefined) {
          validators.push(Validators.min(field.validation.min));
        }
        if (field.validation.max !== undefined) {
          validators.push(Validators.max(field.validation.max));
        }
      }

      formGroup[field.datakey] = ['', validators];
    });
    this.employeeForm = this.fb.group(formGroup);
  }
  onSubmit() {
    if (this.employeeForm.valid) {
      console.log('form submitted', this.employeeForm.value);
    } else {
      this.markFormGroupTouched(this.employeeForm);
      console.log('plese fix the errors');
    }
  }
  getControl(fieldName: string) {
    return this.employeeForm.get(fieldName);
  }
  hasError(controlName: string, errorName: string): boolean {
    const control = this.employeeForm.get(controlName);
    return !!control?.touched && !!control?.hasError(errorName);
  }
  markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach((key) => {
      const control = formGroup.get(key);
      control?.markAsTouched;
    });
  }
}
