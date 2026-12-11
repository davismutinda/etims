import { Component, NO_ERRORS_SCHEMA, OnInit } from '@angular/core';
import { MaterialModule } from 'src/app/material.module';
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CoreService } from 'src/app/services/core.service';



export interface Department {
  id: string;
  name: string;
  description: string;

}


export interface Branch {
  id: string;
  name: string;
}



@Component({
  selector: 'app-add-employee',
  standalone: true,
  imports: [MaterialModule, FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './add-employee.component.html',
  styleUrl: './add-employee.component.scss',
  schemas:[NO_ERRORS_SCHEMA]
})
export class AddEmployeeComponent implements OnInit {
  employement_types:any=[];
  minDate: Date;
  maxDate: Date=new Date();
  days= ['Monday', 'Tuesday', 'Wensday', 'Thursday', 'Friday', 'Saturday','Sunday'];
  personalInformationForm = this._formBuilder.group({
    first_name: ['', Validators.required],
    last_name: ['', Validators.required],
    middle_name: [''],
    dob: [''],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required], 
    national_id: ['', Validators.required],
    education: [''],
    gender: ['', Validators.required],
    marital_status: ['', Validators.required],
    personal_email: [''],
    address: [''],
    country: ['', Validators.required], 
    nationality: ['', Validators.required],
  });
  employmentFormationForm = this._formBuilder.group({
    employement_type: ['', Validators.required],
    role: ['', Validators.required],
    employee_no: [''],
    branch: ['', Validators.required],
    department: ['', Validators.required],
    off_days: ['', Validators.required],
    date_of_employment: ['', Validators.required],
    contract_end_date: [''],
  });

  salaryForm = this._formBuilder.group({
    amount: ['', Validators.required],
    currency: ['', Validators.required],
    reference: ['Basic', Validators.required],
    voluntary_provident: ['', Validators.required],
    insurance_relief: ['', Validators.required],
    kra_pin: ['', Validators.required],
    nhif: ['', Validators.required],
    nssf: ['', Validators.required],
    disabled: [''],
  });
  paymentForm = this._formBuilder.group({
    method: ['Bank', Validators.required],
    bank_name: ['', Validators.required],
    branch_name: ['', Validators.required],
    account_name: ['', Validators.required],
    account_no: ['', Validators.required],
  });

  nextOfKinForm = this._formBuilder.group({
    first_name: ['', Validators.required],
    last_name: ['', Validators.required],
    relationship: ['', Validators.required],
    phone: ['', Validators.required],
  });
  contacts = this._formBuilder.group({
    name: ['', Validators.required],
    email: ['', Validators.required],
    phone: ['', Validators.required],
  });
  departments:Department[]=[]
  branchs:Branch[]=[]
  department:Department[]=[]
  roles:any=[]
  constructor(private _formBuilder: FormBuilder,public service:CoreService) {
    this.minDate = this.calculateMinDate();
  }
  ngOnInit(): void {
    this.getDepartments();
    this.getBranch();
    this.getEmploymentTypes();
    this.getRoles();
  }
  getRoles(){
    this.service.getRoles().subscribe((res)=>{
      this.roles=res.results
     
    })
   }

  getDepartments(){
    this.service.getDepartments().subscribe((res)=>{
    this.departments=res.results;
    })
  }
  getBranch(){
    this.service.getBranchs().subscribe((res)=>{
       this.branchs= res.results
    })
  }
  getEmploymentTypes(){
    this.service.getEmploymentTypes().subscribe((res)=>{
      this.employement_types=res.results;
     
    })
  }
  addEmployee(){
    let data:any=this.personalInformationForm.value
    data.salary_details=this.salaryForm.value
    data.n=this.employmentFormationForm.value
    data.next_of_kin=this.nextOfKinForm.value
    data.banking=this.paymentForm.value
    this.service.addEmployee(data).subscribe((res)=>{
      console.log('ddd',res);
    })
  }
  calculateMinDate(): Date {
    const currentDate = new Date();
    const minDate = new Date(currentDate);
    minDate.setFullYear(currentDate.getFullYear() - 18);
    return minDate;
  }
}
