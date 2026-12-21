
import { Component, ViewChild } from '@angular/core';

import { Appointment } from '../../models/appointment';
import { AppointmentForm } from '../appointment-form/appointment-form';
import { AppointmentList } from '../appointment-list/appointment-list';
import { AppointmentSummary } from '../appointment-summary/appointment-summary';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [
    AppointmentForm,
    AppointmentList,
    AppointmentSummary
  ],
  templateUrl: './appointments.html',
  styleUrl: './appointments.css'
})
export class Appointments {

  appointments: Appointment[] = [];

  @ViewChild(AppointmentForm)
  appointmentForm!: AppointmentForm;

  addAppointment(data: Appointment) {
    this.appointments = [...this.appointments, data];

    alert('Appointment booked successfully!');
  }

  cancelAppointment(id: number) {
    this.appointments = this.appointments.map(item =>
      item.id === id
        ? { ...item, status: 'Cancelled' }
        : item
    );
  }

  clearForm() {
    this.appointmentForm.resetAppointmentForm();
  }

  focusPatient() {
    this.appointmentForm.focusPatientName();
  }
}
