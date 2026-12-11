

import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { TablerIconsModule } from 'angular-tabler-icons';
import { NgxLoadingModule } from 'ngx-loading';
import { ToastrService } from 'ngx-toastr';
import { MaterialModule } from 'src/app/material.module';
import { CoreService } from 'src/app/services/core.service';
import { MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';

@Component({
  selector: 'app-notices',
  standalone: true,
  imports: [MaterialModule, FormsModule, ReactiveFormsModule,CommonModule,TablerIconsModule,NgxLoadingModule],
  templateUrl: './notices.component.html',
  styleUrl: './notices.component.scss'
})
export class NoticesComponent {
  dataSource = new MatTableDataSource<any>([]);
  form: FormGroup;
  branchs:any=[];
  loading=false;
  displayedColumns: string[] = [
    'sn',
    'title',
    'cont',
    'dtlUrl',
    'regrNm'
  ];
 
  constructor(private fb: FormBuilder,public service:CoreService,public toastr:ToastrService,public dialog: MatDialog) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      bhfId: ['', Validators.required],
      lastReqDt:['20180524000000', Validators.required],
    });
    this.getCompanies();
  }
  getCompanies(){
    this.loading=true
    this.service.getBranchs().subscribe((res)=>{
      this.branchs=res.data
      this.loading=false
    },(err)=>{
      this.loading=false
    })
  }

  onSubmit() {
    if (this.form.valid) {
      this.loading=true
      this.service.getNotices(this.form.value).subscribe((res)=>{
        console.log(res.data);
        if (res.data !=null){
        this.dataSource=new MatTableDataSource(res.data.noticeList)
        this.loading=false;
        this.toastr.success(res.resultMsg,'Success')
        }else{
          this.toastr.info(res.resultMsg,'Success');
          this.loading=false;
          this.dataSource=new MatTableDataSource<any>([]);

        }
        
      },(err)=>{
        this.loading=false;
      })
    }
  }


}
