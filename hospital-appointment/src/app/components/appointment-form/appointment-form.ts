
import {
  Component,
  Output,
  EventEmitter,
  ViewChild,
  ElementRef
} from '@angular/core';

import { FormsModule, NgForm } from '@angular/forms';
import { Appointment } from '../../models/appointment';

@Component({
  selector: 'app-appointment-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './appointment-form.html',
  styleUrl: './appointment-form.css'
})
export class AppointmentForm {

  @Output() appointmentBooked = new EventEmitter<Appointment>();

  @ViewChild('patientInput')
  patientInput!: ElementRef;

  @ViewChild('appointmentForm')
  appointmentForm!: NgForm;

  departments: string[] = [
    'General Medicine',
    'Cardiology',
    'Dermatology',
    'Orthopedics',
    'Neurology'
  ];

  doctors: { [key: string]: string[] } = {
    'General Medicine': ['Dr. Ravi', 'Dr. Suresh'],
    'Cardiology': ['Dr. Kumar', 'Dr. Priya'],
    'Dermatology': ['Dr. Anjali', 'Dr. Meena'],
    'Orthopedics': ['Dr. Rajesh', 'Dr. Arun'],
    'Neurology': ['Dr. Vinay', 'Dr. Kiran']
  };

  selectedDoctors: string[] = [];

  appointment: any = {
    patientName: '',
    email: '',
    phone: '',
    age: null,
    gender: '',
    department: '',
    doctorName: '',
    appointmentDate: '',
    appointmentTime: '',
    reason: '',
    terms: false
  };

  minDate: string = new Date().toISOString().split('T')[0];

  onDepartmentChange() {
    this.selectedDoctors =
      this.doctors[this.appointment.department] || [];

    this.appointment.doctorName = '';
  }

  submitAppointment(form: NgForm) {

    if (form.invalid) {
      return;
    }

    const newAppointment: Appointment = {
      ...this.appointment,
      id: Date.now(),
      status: 'Confirmed'
    };

    this.appointmentBooked.emit(newAppointment);

    this.resetAppointmentForm();
  }

  resetAppointmentForm() {
    this.appointment = {
      patientName: '',
      email: '',
      phone: '',
      age: null,
      gender: '',
      department: '',
      doctorName: '',
      appointmentDate: '',
      appointmentTime: '',
      reason: '',
      terms: false
    };

    this.selectedDoctors = [];

    this.appointmentForm?.resetForm(this.appointment);
  }

  focusPatientName() {
    this.patientInput.nativeElement.focus();
  }
}
