import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-card-form',
  imports: [ReactiveFormsModule],
  templateUrl: './card-form.html',
  styleUrl: './card-form.css',
})
export class CardForm {
  cardForm = new FormGroup({
    name: new FormControl('', [Validators.required]),
    cardNumber: new FormControl(''),
    experiation: new FormControl(''),
    securityCode: new FormControl(''),
  });
}
