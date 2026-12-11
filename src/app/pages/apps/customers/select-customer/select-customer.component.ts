import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { TablerIconsModule } from 'angular-tabler-icons';
import { NgxLoadingModule } from 'ngx-loading';
import { MaterialModule } from 'src/app/material.module';
import { CoreService } from 'src/app/services/core.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-select-customer',
  standalone: true,
  imports: [MaterialModule, FormsModule, ReactiveFormsModule,CommonModule,TablerIconsModule,NgxLoadingModule],
  templateUrl: './select-customer.component.html',
  styleUrl: './select-customer.component.scss'
})
export class SelectCustomerComponent implements OnInit{
  customerForm:FormGroup;
  branchs:any=[];
  loading=false;
  constructor(public service:CoreService,private _formBuilder: FormBuilder,public toastr:ToastrService) {}

  ngOnInit(): void {
    this.getBranch();
    this.customerForm = this._formBuilder.group({
    bhfId:['', Validators.required],
    custmTin: ['', Validators.required]
    });
  }
  getBranch(){
    // this.service.getBranchs().subscribe((res)=>{
    //   this.branchs=res.data
    // })
    this.service.companyBranchs().subscribe((res)=>{
      this.branchs=res
    })
   
  }
  selectCustomer(){
    this.loading=true
    this.service.selectCustomer(this.customerForm.value).subscribe((res)=>{
    // this.branchInsuranceForm.reset(
      this.toastr.success('Success',res.data)
  
    this.loading=false;
    },(err)=>{

    })
  }
}