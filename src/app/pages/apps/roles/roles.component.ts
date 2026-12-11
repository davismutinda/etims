import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit, ViewChild } from '@angular/core';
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
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogTitle, MatDialogContent, MatDialogActions, MatDialogClose, MatDialogRef, MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { NgxLoadingModule } from 'ngx-loading';


export interface Role {
  id: string;
  name: string;
  description:string,
  company: any;
}

@Component({
  selector: 'app-roles',
  standalone: true,
  imports: [MaterialModule, FormsModule, ReactiveFormsModule,CommonModule,TablerIconsModule,NgxLoadingModule],
  templateUrl: './roles.component.html',
  styleUrl: './roles.component.scss'
})
export class RolesComponent  implements OnInit{
  roleForm:FormGroup;
  loading=false;
  displayedColumns: string[] = ['sn','name', 'description', 'company','action'];
  dataSource = new MatTableDataSource([]);
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator = Object.create(null);
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
  constructor(public service:CoreService,private _formBuilder: FormBuilder,public activated:ActivatedRoute,private toastr: ToastrService,public dialog: MatDialog) { }

 ngOnInit(): void {
  this.getRoles();
 }
 getRoles(){
  this.service.getRoles().subscribe((res)=>{
    this.dataSource=new MatTableDataSource(res.results);
    this.dataSource.paginator=this.paginator;
  })
 }

 openDialog(action: string, obj: any): void {
  obj.action = action;
  const dialogRef = this.dialog.open(EditRole, {
    data: obj,
  });
  dialogRef.afterClosed().subscribe((result:any) => {
    if (result.event === 'UPDATE') {
      this.loading=true;
      this.service.updateRole(result.data).subscribe((res)=>{
        this.toastr.success("Updates Role","Success");
        this.getRoles();
        this.loading=false;
      },(err)=>{
        this.loading=false;
      })
    }else if (result.event === 'Delete') {
    }else{

    }
  });
}

 
}

@Component({
  selector: 'app-edit-role',
  templateUrl: 'edit-role.html',
  standalone: true,
  imports: [
    MaterialModule,
    ReactiveFormsModule,
    CommonModule,
    NgxLoadingModule
  ],
})
export class EditRole {
  action:string='UPDATE'
  local_data:any={}
  companies:any=[]
  constructor(
    public dialogRef: MatDialogRef<EditRole>,
    @Inject(MAT_DIALOG_DATA) public data: Role,
    private _formBuilder: FormBuilder,
    public service:CoreService
  ) {
    this.getCompanies();
    this.roleForm.patchValue({name:this.data.name,description:this.data.description,company:this.data.company.id,id:this.data.id})
  }

  

  roleForm = this._formBuilder.group({
    id:['',Validators.required],
    name: ['', Validators.required],
    description: ['', Validators.required],
    company: ['', Validators.required],
    roles: [[]]
  });
 
 getCompanies(){
  this.service.getCompanies().subscribe((res)=>{
    this.companies=res.results
  })
}
onNoClick(): void {
  this.dialogRef.close();
}
updateRole(): void {
  this.dialogRef.close({ event: this.action, data:this.roleForm.value});
}

}