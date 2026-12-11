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
interface Company {
  id: number;
  name: string;
}


@Component({
  selector: 'app-add-branch',
  standalone: true,
  imports: [MaterialModule, FormsModule, ReactiveFormsModule,CommonModule,TablerIconsModule],
  templateUrl: './add-branch.component.html',
  styleUrl: './add-branch.component.scss'
})
export class AddBranchComponent  implements OnInit{
  companies:Company[]=[];
  branchForm:FormGroup;
  constructor(public service:CoreService,private _formBuilder: FormBuilder) {}

  ngOnInit(): void {
    this.getCompanies();
    this.branchForm = this._formBuilder.group({
      name: ['', Validators.required],
      email: ['', Validators.required],
      phone: [''],
      address:['', Validators.required],
      postal_code:[''],
      company:['', Validators.required],
    });
  }
  getCompanies(){
    this.service.getCompanies().subscribe((res)=>{
      this.companies=res.results
    })
  }
  addBranch(){
    console.log(this.branchForm.value)
    this.service.addBranch(this.branchForm.value).subscribe((res)=>{
    this.branchForm.reset();
    },(err)=>{

    })
  }
}
