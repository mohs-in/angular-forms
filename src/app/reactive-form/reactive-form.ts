import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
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
  inline?: boolean;
  multiple?: boolean;
}

@Component({
  selector: 'reactive-form',
  templateUrl: './reactive-form.html',
  styleUrls: ['./reactive-form.css'],
  standalone: true,
  host: { ngSkipHydration: 'true' },
  imports: [CommonModule, NgFor, NgIf, ReactiveFormsModule],
})
export class ReactiveForm implements OnInit {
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
        maxlength: 20,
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
        min: 1,
        max: 100,
        patternMessage: 'Age must be between 1 and 100',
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
      placeholder: 'select Gender',
      options: [
        { key: 'Male', value: 'male' },
        { key: 'Female', value: 'female' },
        { key: 'Other', value: 'other' },
      ],
    },

    {
      label: 'Address',
      datakey: 'address',
      required: true,
      type: 'textarea',
      placeholder: 'Enter your address',
      validation: {
        minlength: 10,
        maxlength: 200,
      },
    },
    {
      label: 'Department',
      datakey: 'department',
      type: 'radio',
      required: true,
      inline: true,
      options: [
        { key: 'IT', value: 'it' },
        { key: 'HR', value: 'hr' },
        { key: 'Finance', value: 'finance' },
        { key: 'Marketing', value: 'marketing' },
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
      console.log('Form submitted successfully!', this.employeeForm.value);

      alert('Form submitted successfully!');
      this.employeeForm.reset();
    } else {
      this.markFormGroupTouched(this.employeeForm);
      console.log('Please fix the errors in the form');
    }
  }

  markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach((key) => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }

  hasError(controlName: string, errorName: string): boolean {
    const control = this.employeeForm.get(controlName);
    return !!control?.touched && !!control?.hasError(errorName);
  }

  getControl(fieldName: string) {
    return this.employeeForm.get(fieldName);
  }
}
