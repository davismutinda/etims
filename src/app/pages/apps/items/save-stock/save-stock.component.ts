
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { TablerIconsModule } from 'angular-tabler-icons';
import { NgxLoadingModule } from 'ngx-loading';
import { ToastrService } from 'ngx-toastr';
import { MaterialModule } from 'src/app/material.module';
import { CoreService } from 'src/app/services/core.service';

@Component({
  selector: 'app-save-stock',
  standalone: true,
  imports: [MaterialModule, FormsModule, ReactiveFormsModule,CommonModule,TablerIconsModule,NgxLoadingModule],
  templateUrl: './save-stock.component.html',
  styleUrl: './save-stock.component.scss'
})
export class SaveStockComponent implements OnInit {
  form: FormGroup;
  branchs:any=[];
  loading=false;
  constructor(private fb: FormBuilder,public service:CoreService,public toastr:ToastrService) { }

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
    })
  }

  onSubmit() {
    if (this.form.valid) {
      this.loading=true
      this.service.selectStockItmes(this.form.value).subscribe((res)=>{
        console.log(res);
        this.loading=false;
        this.toastr.success(res.resultMsg,'Success')
      },(err)=>{
        this.loading=false;
      })
    }
  }
}
