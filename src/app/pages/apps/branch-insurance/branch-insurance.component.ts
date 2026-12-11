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
import { NgxLoadingModule } from 'ngx-loading';
import { ToastrService } from 'ngx-toastr';
interface Company {
  id: number;
  name: string;
}


@Component({
  selector: 'app-branch-insurance',
  standalone: true,
  imports: [MaterialModule, FormsModule, ReactiveFormsModule,CommonModule,TablerIconsModule,NgxLoadingModule],
  templateUrl: './branch-insurance.component.html',
  styleUrl: './branch-insurance.component.scss'
})
export class BranchInsuranceComponent implements OnInit {
  branchs:any=[];
  branchInsuranceForm:FormGroup;
  user:any={}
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
    this.getCompanies();
    this.branchInsuranceForm = this._formBuilder.group({
        isrccNm: ['', Validators.required],
        isrcRt: ['', Validators.required],
        isrccCd:['', Validators.required],
        useYn: ['Y', Validators.required],
        bhfId: ['Y', Validators.required],
        regrId: [this.user.first_name, Validators.required],
        regrNm: [this.user.first_name, Validators.required],
        modrNm: [this.user.first_name, Validators.required],
        modrId: [this.user.first_name, Validators.required],
    });
  }
  getCompanies(){
    this.service.getBranchs().subscribe((res)=>{
    this.branchs=res.data;
    })
  }
  addBranchInsurance(){
    console.log(this.branchInsuranceForm.value)
    this.loading=true
    this.service.addInsurance(this.branchInsuranceForm.value).subscribe((res)=>{
    this.branchInsuranceForm.reset();
    this.branchInsuranceForm.patchValue({regrId:this.user.first_name,regrNm:this.user.first_name,modrNm:this.user.first_name,modrId:this.user.first_name})

    this.toastr.success('Added Insurance','Success');
    this.loading=false;
    },(err)=>{
      this.loading=false;
      this.toastr.error('Request Failed','Error');

    })
  }
}
