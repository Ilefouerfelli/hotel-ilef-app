import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { Reservation } from '../../models/reservation';
import { ReservationService } from '../../services/reservation';

@Component({
  selector: 'app-reservation-list',
  imports: [NgFor, NgIf],
  templateUrl: './reservation-list.html',
})
export class ReservationList implements OnInit {
  reservations: Reservation[] = [];

  constructor(private reservationService: ReservationService) {}

  ngOnInit(): void {
    this.reservations = this.reservationService.getAllReservations();
  }

  onDelete(id: string): void {
    this.reservationService.deleteReservation(id);
  }
}