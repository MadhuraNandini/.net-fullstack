import { Component, OnInit } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router } from '@angular/router';

import { ApplicationService } from '../../services/application.service';

import {
  nameValidator,
  emailDomainValidator,
  passwordStrengthValidator,
  passwordMatchValidator,
  minimumAgeValidator,
  usernameValidator
} from '../../validators/custom-validators';

@Component({
  selector: 'app-apply',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './apply.html'
})
export class Apply implements OnInit {

  submitted = false;

  currentYear = new Date().getFullYear();

  applicationForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private applicationService: ApplicationService,
    private router: Router
  ) {

    this.applicationForm = this.fb.group({

      personalInformation: this.fb.group({
        fullName: ['', [
          Validators.required,
          Validators.minLength(3),
          nameValidator()
        ]],

        email: ['', [
          Validators.required,
          Validators.email,
          emailDomainValidator([
            'gmail.com',
            'outlook.com',
            'yahoo.com'
          ])
        ]],

        phone: ['', [
          Validators.required,
          Validators.pattern(/^[0-9]{10}$/)
        ]],

        dob: ['', [
          Validators.required,
          minimumAgeValidator(18)
        ]],

        gender: ['', Validators.required],

        address: ['', [
          Validators.required,
          Validators.minLength(10)
        ]],

        city: ['', Validators.required],

        pinCode: ['', [
          Validators.required,
          Validators.pattern(/^[0-9]{6}$/)
        ]]
      }),

      educationalInformation: this.fb.group({
        qualification: ['', Validators.required],
        specialization: ['', Validators.required],
        college: ['', Validators.required],

        graduationYear: ['', [
          Validators.required,
          Validators.min(1900),
          Validators.max(this.currentYear)
        ]],

        percentage: ['', [
          Validators.required,
          Validators.min(0),
          Validators.max(100)
        ]]
      }),

      professionalInformation: this.fb.group({
        jobRole: ['', Validators.required],
        experienceType: ['Fresher', Validators.required],

        yearsOfExperience: [''],
        previousCompany: [''],

        expectedSalary: ['', [
          Validators.required,
          Validators.min(15000)
        ]],

        preferredLocation: ['', Validators.required],
        noticePeriod: ['']
      }),

      skills: this.fb.array([
        this.createSkill()
      ]),

      projects: this.fb.array([]),

      accountInformation: this.fb.group({
        username: ['', [
          Validators.required,
          Validators.minLength(5),
          usernameValidator()
        ]],

        password: ['', [
          Validators.required,
          Validators.minLength(6),
          passwordStrengthValidator()
        ]],

        confirmPassword: ['', Validators.required],

        terms: [false, Validators.requiredTrue]

      }, {
        validators: passwordMatchValidator
      })

    });
  }

  ngOnInit(): void {
    this.applicationForm
      .get('professionalInformation.experienceType')
      ?.valueChanges.subscribe(value => {
        this.updateExperienceValidators(value);
      });
  }

  get personalInformation(): FormGroup {
    return this.applicationForm.get('personalInformation') as FormGroup;
  }

  get educationalInformation(): FormGroup {
    return this.applicationForm.get('educationalInformation') as FormGroup;
  }

  get professionalInformation(): FormGroup {
    return this.applicationForm.get('professionalInformation') as FormGroup;
  }

  get accountInformation(): FormGroup {
    return this.applicationForm.get('accountInformation') as FormGroup;
  }

  get skills(): FormArray {
    return this.applicationForm.get('skills') as FormArray;
  }

  get projects(): FormArray {
    return this.applicationForm.get('projects') as FormArray;
  }

  createSkill(): FormGroup {
    return this.fb.group({
      skillName: ['', Validators.required],
      proficiency: ['', Validators.required]
    });
  }

  createProject(): FormGroup {
    return this.fb.group({
      title: ['', Validators.required],

      technologies: ['', Validators.required],

      description: ['', [
        Validators.required,
        Validators.minLength(20)
      ]],

      githubUrl: ['', Validators.pattern(
        /^https?:\/\/.+/
      )]
    });
  }

  addSkill(): void {
    if (this.skills.length < 10) {
      this.skills.push(this.createSkill());
    }
  }

  removeSkill(index: number): void {
    if (this.skills.length > 1) {
      this.skills.removeAt(index);
    }
  }

  addProject(): void {
    this.projects.push(this.createProject());
  }

  removeProject(index: number): void {
    this.projects.removeAt(index);
  }

  updateExperienceValidators(value: string): void {

    const years = this.professionalInformation.get('yearsOfExperience');
    const company = this.professionalInformation.get('previousCompany');
    const notice = this.professionalInformation.get('noticePeriod');

    if (value === 'Experienced') {

      years?.setValidators([
        Validators.required,
        Validators.min(0.1)
      ]);

      company?.setValidators([
        Validators.required
      ]);

      notice?.setValidators([
        Validators.required
      ]);

    } else {

      years?.clearValidators();
      company?.clearValidators();
      notice?.clearValidators();

      years?.setValue('');
      company?.setValue('');
      notice?.setValue('');
    }

    years?.updateValueAndValidity();
    company?.updateValueAndValidity();
    notice?.updateValueAndValidity();
  }

  // Demonstrating patchValue()
  fillSamplePersonalInformation(): void {
    this.personalInformation.patchValue({
      fullName: 'Sample Applicant',
      city: 'Vijayawada'
    });
  }

  // Demonstrating setValue()
  fillSampleSkill(): void {
    this.skills.at(0).setValue({
      skillName: 'Angular',
      proficiency: 'Intermediate'
    });
  }

  // Demonstrating reset()
  resetForm(): void {
    this.applicationForm.reset();

    this.professionalInformation.patchValue({
      experienceType: 'Fresher'
    });

    this.skills.clear();
    this.skills.push(this.createSkill());

    this.projects.clear();

    this.submitted = false;
  }

  isInvalid(group: string, field: string): boolean {
    const control = this.applicationForm
      .get(group + '.' + field);

    return !!control &&
      control.invalid &&
      (control.touched || control.dirty);
  }

  submitApplication(): void {

    this.submitted = true;

    if (this.applicationForm.invalid) {
      this.applicationForm.markAllAsTouched();
      return;
    }

    const raw = this.applicationForm.getRawValue();

    // Prevent duplicate skill names
    const skillNames = raw.skills.map(
      (skill: any) => skill.skillName.trim().toLowerCase()
    );

    if (new Set(skillNames).size !== skillNames.length) {
      alert('Duplicate skill names are not allowed.');
      return;
    }

    // getRawValue() retrieves the complete form values
    const application = {
      personalInformation: raw.personalInformation,
      educationalInformation: raw.educationalInformation,
      professionalInformation: raw.professionalInformation,
      skills: raw.skills,
      projects: raw.projects,

      // Password and confirmPassword are not stored
      accountInformation: {
        username: raw.accountInformation.username
      }
    };

    this.applicationService.addApplication(application);

    alert('Application submitted successfully!');

    this.router.navigate(['/applications']);
  }
}