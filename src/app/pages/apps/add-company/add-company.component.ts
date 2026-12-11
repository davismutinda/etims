import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource, MatTable } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MaterialModule } from 'src/app/material.module';
import { CommonModule } from '@angular/common';
import { TablerIconsModule } from 'angular-tabler-icons';
import { CoreService } from 'src/app/services/core.service';
import { NgxLoadingModule } from 'ngx-loading';
import { ToastrService } from 'ngx-toastr';

interface Department {
  name: string ;
  description: string ;
}

@Component({
  selector: 'app-add-company',
  standalone: true,
  imports: [MaterialModule, FormsModule, ReactiveFormsModule,CommonModule,TablerIconsModule,NgxLoadingModule],
  templateUrl: './add-company.component.html',
  styleUrl: './add-company.component.scss'
})

export class AddCompanyComponent implements OnInit {
  
  departments:Department[]=[];
  selectedFile: File;
  imageUrl: string | ArrayBuffer;
  loading=false;
  dataSource = new MatTableDataSource(this.departments);
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator = Object.create(null);
  companyForm = this._formBuilder.group({
    tin: ['', Validators.required],
    dvcSrlNo:['', Validators.required],
    bhfId:['', Validators.required],
  });

  adminForm = this._formBuilder.group({
    first_name: ['', Validators.required],
    last_name: ['', Validators.required],
    email: ['', Validators.required],
    phone: ['', Validators.required],
    role:['Administrator', Validators.required],
  });

  constructor(private _formBuilder: FormBuilder,public service:CoreService,public toastr:ToastrService) {}

  ngOnInit(): void {
    
  }



  submit(){
    this.loading=true
    let data:any=this.companyForm.value
    data.admin=this.adminForm.value
    this.service.addCompany(data).subscribe((res)=>{
      this.loading=false;
      this.toastr.success(res.resultMsg,'Success');
    },(err)=>{
      this.loading=true;
    })
  }

  
}



