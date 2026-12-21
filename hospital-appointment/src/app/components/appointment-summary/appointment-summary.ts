
import { Component, Input } from '@angular/core';
import { Appointment } from '../../models/appointment';

@Component({
  selector: 'app-appointment-summary',
  standalone: true,
  templateUrl: './appointment-summary.html',
  styleUrl: './appointment-summary.css'
})
export class AppointmentSummary {

  @Input() appointments: Appointment[] = [];

  get totalAppointments() {
    return this.appointments.length;
  }

  get confirmedAppointments() {
    return this.appointments.filter(
      item => item.status === 'Confirmed'
    ).length;
  }

  get cancelledAppointments() {
    return this.appointments.filter(
      item => item.status === 'Cancelled'
    ).length;
  }
}
