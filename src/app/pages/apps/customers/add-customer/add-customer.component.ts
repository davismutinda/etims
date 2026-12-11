import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { TablerIconsModule } from 'angular-tabler-icons';
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
  FormGroup
} from '@angular/forms';
import { MaterialModule } from 'src/app/material.module';
import { CoreService } from 'src/app/services/core.service';
import { ToastrService } from 'ngx-toastr';
import { NgxLoadingModule } from 'ngx-loading';


@Component({
  selector: 'app-add-customer',
  standalone: true,
  imports: [MaterialModule, FormsModule, ReactiveFormsModule,CommonModule,TablerIconsModule,NgxLoadingModule],
  templateUrl: './add-customer.component.html',
  styleUrl: './add-customer.component.scss'
})
export class AddCustomerComponent implements OnInit{
  customerForm:FormGroup;
  branchs:any=[];
  user:any={};
  loading=false;
  constructor(public service:CoreService,private _formBuilder: FormBuilder,public toastr:ToastrService) {}

  ngOnInit(): void {
    const userData:any= localStorage.getItem('user');
    if (userData !== null) {
      const user = JSON.parse(userData);
      this.user = user;
  } else {
      console.error('User data not found in localStorage');
  }
    this.customerForm = this._formBuilder.group({
      email: ['', Validators.required],
      telNo: [''],
      faxNo: [''],
      custNo:[],
      adrs:['', Validators.required],
      custNm:['', Validators.required],
      bhfId:['', Validators.required],
    useYn: ['', Validators.required],
    custTin: ['', Validators.required],
    remark: ['', Validators.required],
    regrNm: [this.user.first_name, Validators.required],
    regrId: [this.user.first_name, Validators.required],
    modrNm: [this.user.first_name, Validators.required],
    modrId: [this.user.first_name, Validators.required]
    });
    this.getBranchs()
  }
  getBranchs(){
    // this.service.getBranchs().subscribe((res)=>{
    //   this.branchs=res.data
    // })
    this.service.companyBranchs().subscribe((res)=>{
      this.branchs=res.results
    })
  }
  addCustomer(){
    this.loading=true;
    this.service.addCustomer(this.customerForm.value).subscribe((res)=>{
    this.customerForm.reset();
    this.toastr.success('Created Customer','Success')
    this.loading=false;
    },(err)=>{
      this.loading=false;
      this.toastr.success('Please try later','Request Failed')
    })
  }
}