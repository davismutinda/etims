import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { TablerIconsModule } from 'angular-tabler-icons';
import { MaterialModule } from 'src/app/material.module';

import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
  FormGroup
} from '@angular/forms';
import { CoreService } from 'src/app/services/core.service';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NgxLoadingModule } from 'ngx-loading';

@Component({
  selector: 'app-add-role',
  standalone: true,
  imports: [MaterialModule, FormsModule, ReactiveFormsModule,CommonModule,TablerIconsModule,NgxLoadingModule],
  templateUrl: './add-role.component.html',
  styleUrl: './add-role.component.scss'
})
export class AddRoleComponent implements OnInit {
  roleForm:FormGroup;
  loading=false;
  branchs:any=[];
  user:any={};
  constructor(public service:CoreService,private _formBuilder: FormBuilder,public activated:ActivatedRoute,private toastr: ToastrService) {}
 ngOnInit(): void {
  const userData:any= localStorage.getItem('user');
  if (userData !== null) {
    const user = JSON.parse(userData);
    this.user = user;
} else {
    console.error('User data not found in localStorage');
}
  this.roleForm = this._formBuilder.group({
    tin: ['', Validators.required],
    bhfId: ['', Validators.required],
    userId: ['', Validators.required],
    userNm: ['', Validators.required],
    email: ['', Validators.required],
    pwd: ['', Validators.required],
    adrs: [null],
    cnct: [null],
    authCd: [null],
    remark: [null],
    useYn: ['Y', Validators.required],
    regrId: [this.user.first_name, Validators.required],
    regrNm: [this.user.first_name, Validators.required],
    modrNm: [this.user.first_name, Validators.required],
    modrId: [this.user.first_name, Validators.required],
  });
  this.getBranchs();
 }

 getBranchs(){
  this.service.getBranchs().subscribe((res)=>{
    this.branchs=res.data;
  })
}

 addRole(){
  this.loading=true;
  this.service.addRole(this.roleForm.value).subscribe((res)=>{
    this.loading=false;
    this.roleForm.reset();
    this.toastr.success('Added User','Success');
    this.roleForm.patchValue({regrId:this.user.first_name,regrNm:this.user.first_name,modrNm:this.user.first_name,modrId:this.user.first_name})
  },(err)=>{
    this.loading=false;
    this.toastr.error('Error has occured','Request Failed');
  })
 }

 onSelectionChange(event:any){
console.log(event.value);
let branch=this.branchs.find((obj:any)=>obj.bhfId==event.value)
this.roleForm.patchValue({tin:branch.tin})
 }
}
