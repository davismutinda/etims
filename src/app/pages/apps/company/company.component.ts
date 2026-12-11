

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
  selector: 'app-company',
  standalone: true,
  imports: [MaterialModule, FormsModule, ReactiveFormsModule,CommonModule,TablerIconsModule,NgxLoadingModule],
  templateUrl: './company.component.html',
  styleUrl: './company.component.scss'
})

export class CompanyComponent implements OnInit {


  departments:Department[]=[];
  users:any=[];
  selectedFile: File;
  imageUrl: string | ArrayBuffer;
  logo_url=null;
  dataSource = new MatTableDataSource(this.departments);
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator = Object.create(null);
  companyForm = this._formBuilder.group({
    id: ['',Validators.required],
    name: ['', [Validators.required, Validators.maxLength(255)]],
    logo: [null],
    contact_number: [''],
    tin: ['',],
    website_link: [''],
    bg_color: ['', Validators.required],
    color: ['',Validators.required]
  });
 


  constructor(private _formBuilder: FormBuilder,public service:CoreService,public toastr:ToastrService) {}

  ngOnInit(): void {
    this.service.getCompany().subscribe((res)=>{
      
      this.companyForm.patchValue(res)
      this.logo_url=res.logo;
    })
    
  }


  onFileSelected(event:any) {
    this.selectedFile = <File>event.target.files[0];
    
    if (this.selectedFile) {
      const reader = new FileReader();
      
      reader.onload = (event: any) => {
        this.imageUrl = event.target.result;
      };

      reader.readAsDataURL(this.selectedFile);
    }
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      this.companyForm.patchValue({
        logo: file
      });
    }
  }
  submit(){
    let data:any=this.companyForm.value
    const formData = new FormData();
    formData.append('file',data.logo);
    formData.append('company',JSON.stringify(data));
    this.service.updateCompany(data.id,formData).subscribe((res)=>{
      this.toastr.success("Successfully Created","Success");
      this.imageUrl='';
      this.ngOnInit();
    })
  }

  
}





