import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {

  private applications: any[] = [];
  private nextId = 1;

  addApplication(application: any) {
    const newApplication = {
      ...application,
      id: this.nextId++
    };

    this.applications.push(newApplication);
    return newApplication;
  }

  getAllApplications() {
    return this.applications;
  }

  getApplicationById(id: number) {
    return this.applications.find(app => app.id === id);
  }

  deleteApplication(id: number) {
    this.applications = this.applications.filter(
      app => app.id !== id
    );
  }
}