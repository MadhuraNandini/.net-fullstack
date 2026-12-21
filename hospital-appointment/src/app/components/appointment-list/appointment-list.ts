
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Appointment } from '../../models/appointment';
import { AppointmentCard } from '../appointment-card/appointment-card';

@Component({
  selector: 'app-appointment-list',
  standalone: true,
  imports: [FormsModule, AppointmentCard],
  templateUrl: './appointment-list.html',
  styleUrl: './appointment-list.css'
})
export class AppointmentList {

  @Input() appointments: Appointment[] = [];

  @Output() cancelled = new EventEmitter<number>();

  searchName: string = '';
  selectedDepartment: string = '';

  departments = [
    'General Medicine',
    'Cardiology',
    'Dermatology',
    'Orthopedics',
    'Neurology'
  ];

  get filteredAppointments() {
    return this.appointments.filter(item =>
      item.patientName.toLowerCase().includes(
        this.searchName.toLowerCase()
      ) &&
      (this.selectedDepartment === '' ||
       item.department === this.selectedDepartment)
    );
  }

  cancelAppointment(id: number) {
    this.cancelled.emit(id);
  }
}
