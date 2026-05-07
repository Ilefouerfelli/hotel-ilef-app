import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { ReservationService } from '../../services/reservation';
import { Reservation } from '../../models/reservation';

@Component({
  selector: 'app-reservation-form',
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './reservation-form.html',
})
export class ReservationForm implements OnInit {
  reservationForm: FormGroup = new FormGroup({});

  constructor(
    private fb: FormBuilder,
    private reservationService: ReservationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.reservationForm = this.fb.group({
      checkInDate:  ['', Validators.required],
      checkOutDate: ['', Validators.required],
      guestName:    ['', Validators.required],
      guestEmail:   ['', [Validators.required, Validators.email]],
      roomNumber:   ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.reservationForm.valid) {
      const reservation: Reservation = {
        ...this.reservationForm.value,
        id: Date.now().toString()
      };
      this.reservationService.addReservation(reservation);
      this.router.navigate(['/list']);
    }
  }
}