import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContactService } from '../contact-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contactform',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contactform.html',
  styleUrl: './contactform.css',
})
export class Contactform implements OnInit {

  contactForm!: FormGroup;

  submitted = false;

  loading = false;

  successMessage = '';

  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private contactService: ContactService
  ) { }

  ngOnInit(): void {

    this.contactForm = this.fb.group({

      firstName: [
        '',
        [
          Validators.required,
          Validators.minLength(2),
          Validators.maxLength(40)
        ]
      ],

      lastName: [
        '',
        [
          Validators.required,
          Validators.minLength(2),
          Validators.maxLength(20)
        ]
      ],

      contactNo: [
        '',
        [
          Validators.required,
          Validators.pattern('^[0-9]{10}$')
        ]
      ],

      alternativeNo: [
        '',
        [
          Validators.pattern('^[0-9]{10}$')
        ]
      ],

      description: [
        '',
        [
          Validators.required
        ]
      ],

      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],

      // age: [
      //   '',
      //   [
      //     Validators.required,
      //     Validators.min(18),
      //     Validators.max(100)
      //   ]
      // ]

    });

  }

  get form() {
    return this.contactForm.controls;
  }

  onSubmit(): void {

    this.submitted = true;

    this.successMessage = '';

    this.errorMessage = '';

    if (this.contactForm.invalid) {

      return;

    }

    this.loading = true;

    this.contactService.saveContact(this.contactForm.value)
      .subscribe({

        next: (response) => {

          this.loading = false;

          this.successMessage = "Submitted Successfully!";

          this.contactForm.reset();

          this.submitted = false;

          setTimeout(() => {

            this.successMessage = '';

          }, 3000);

        },

        error: (error) => {

          this.loading = false;

          this.errorMessage = "Submission Failed!";

          console.log(error);

        }

      });

  }

}