import { Injectable } from '@angular/core';
import { Reservation } from '../models/reservation';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  private reservations: Reservation[] = [];

  constructor() {
    const saved = localStorage.getItem('reservations');
    this.reservations = saved ? JSON.parse(saved) : [];
  }

  private save(): void {
    localStorage.setItem('reservations', JSON.stringify(this.reservations));
  }

  getAllReservations(): Reservation[] {
    return this.reservations;
  }

  getReservation(id: string): Reservation | undefined {
    return this.reservations.find(r => r.id === id);
  }

  addReservation(reservation: Reservation): void {
    this.reservations.push(reservation);
    this.save();
  }

  deleteReservation(id: string): void {
    const index = this.reservations.findIndex(r => r.id === id);
    if (index !== -1) {
      this.reservations.splice(index, 1);
      this.save();
    }
  }

  updateReservation(updated: Reservation): void {
    const index = this.reservations.findIndex(r => r.id === updated.id);
    if (index !== -1) {
      this.reservations[index] = updated;
      this.save();
    }
  }
}