import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, OnInit } from '@angular/core';
import { TablerIconsModule } from 'angular-tabler-icons';
import { NgxLoadingModule } from 'ngx-loading';
import { MaterialModule } from 'src/app/material.module';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CoreService } from 'src/app/services/core.service';
import { map, startWith } from 'rxjs';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [MaterialModule, FormsModule, ReactiveFormsModule, CommonModule, NgxLoadingModule,TablerIconsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent implements OnInit,AfterViewInit {

  selectedFile: File | null = null;
  userForm = this._formBuilder.group({
    first_name: ['', Validators.required],
    last_name: ['', Validators.required],
    dob: [''],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    education: [''],
    gender: ['', Validators.required],
    role: ['',Validators.required],
    address: [''],
    street: [''],
    town: [''],
    postal_code: [''],
    country: ['', Validators.required],
    nationality: ['', Validators.required],
    national_id: ['', Validators.required],
  });
  roles:any=[];
  supplierForm: FormGroup;
  loading = false;
  data:any={};
  user:any={};
  vehicles:any=[];
  filteredOptions:any=[];
  constructor(private _formBuilder: FormBuilder, public service: CoreService, public router: Router,public toastr:ToastrService,public activated:ActivatedRoute) {
    try {
      const user = localStorage.getItem('user');
      this.user = user ? JSON.parse(user) : null;
    } catch (error) {
      console.error('Failed to parse user data:', error);
    }
    console.log(this.user)
    this.userForm.patchValue(this.user)
  }
  ngOnInit(): void {
  
  }



ngAfterViewInit(): void {
  // this.service.getUsers(this.activated.snapshot.params['id']).subscribe((res)=>{
  //   this.userForm.patchValue(res)
  // })
  this.getRoles();
}



  getRoles(){
    this.service.getRoles().subscribe((res)=>{
      this.roles=res.results

    })
   }
   onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0];
  }

  updateUser() {
    let data:any=this.userForm.value
    data.id=this.activated.snapshot.params['id']
    this.loading = true;
    this.service.updateUser(this.activated.snapshot.params['id'],data).subscribe((res) => {
      this.loading = false;
      this.toastr.success('Successfully Updated','Success')
    }, (err) => {
      this.loading = false;
    })
  }

  onUpload(): void {
    if (this.selectedFile) {
      const formData = new FormData();
      formData.append('file', this.selectedFile, this.selectedFile.name);
      // this.service.profileUpload(formData).subscribe((res)=>{
      //   this.ngAfterViewInit();
      // })
    }
  }

}
