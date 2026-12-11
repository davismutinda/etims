import { Component, ViewChild } from '@angular/core';
import { MatNativeDateModule } from '@angular/material/core';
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
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';

interface Company {
  id: number;
  name: string;
}

@Component({
  selector: 'app-branch-detail',
  standalone: true,
  imports: [MaterialModule,
    FormsModule,
    ReactiveFormsModule,
    TablerIconsModule,
    MatNativeDateModule,CommonModule,
  ],
    
  templateUrl: './branch-detail.component.html',
  styleUrl: './branch-detail.component.scss'
})
export class BranchDetailComponent {
  companies:Company[]=[];
  branchForm:FormGroup;
  departmentForm:FormGroup;
  departments:[]=[];
  displayedColumns: string[] = ['sn','name', 'description','actions'];
  dataSource = new MatTableDataSource([]);
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator = Object.create(null);
  
  constructor(public service:CoreService,private _formBuilder: FormBuilder,public activated:ActivatedRoute,private toastr: ToastrService) {}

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

    this.departmentForm = this._formBuilder.group({
      name: ['', [Validators.required, Validators.minLength(5)]],
      description: [''],
      branch:[this.activated.snapshot.params['id'], Validators.required],
    });

   this.getBranchDetail();
   this.getDepartments();
  }
  getBranchDetail(){
    this.service.getBranch(this.activated.snapshot.params['id']).subscribe((res)=>{
      this.branchForm.patchValue(res);
    })
  }
  getCompanies(){
    this.service.getCompanies().subscribe((res)=>{
      this.companies=res.results
    })
  }
  updateBranch(){
    let data:any=this.branchForm.value
    data.id=this.activated.snapshot.params['id']
    this.service.updateBranch(data).subscribe((res)=>{
      this.getBranchDetail();
      this.toastr.success('Successfully updated', 'Success');
    },(err)=>{

    })
  }
  addDepartment(){
    console.log(this.departmentForm.value)
    this.service.addDepartment(this.departmentForm.value).subscribe((res)=>{
      this.toastr.success('Added  Department', 'Success');
      this.departmentForm.patchValue({name:"",description:""});
      this.getDepartments();
    })
  }
  getDepartments(){
    this.service.getDepartments().subscribe((res)=>{
      this.dataSource= new MatTableDataSource(res.results);
      this.dataSource.paginator = this.paginator;
    })
  }
}
