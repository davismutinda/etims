import { trigger, state, style, transition, animate } from '@angular/animations';
import { CommonModule } from '@angular/common';
import { Component, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { TablerIconsModule } from 'angular-tabler-icons';
import { NgxLoadingModule } from 'ngx-loading';
import { ToastrService } from 'ngx-toastr';
import { MaterialModule } from 'src/app/material.module';
import { CoreService } from 'src/app/services/core.service';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-purchaselist',
  standalone: true,
  imports: [MaterialModule, FormsModule, ReactiveFormsModule,CommonModule,TablerIconsModule,NgxLoadingModule],
  animations: [
    trigger('detailExpand', [
      state('collapsed,void', style({height: '0px', minHeight: '0'})),
      state('expanded', style({height: '*'})),
      transition('expanded <=> collapsed', animate('225ms cubic-bezier(0.4, 0.0, 0.2, 1)')),
    ]),
  ],
  templateUrl: './purchaselist.component.html',
  styleUrl: './purchaselist.component.scss'
})
export class PurchaselistComponent {
  loading=false;
  expandedElement:null;
  form:FormGroup;
  branchs:any=[];
  columnsToDisplay = ['salesDt','Action','spplrInvcNo','spplrNm','totTaxblAmt','totTaxAmt','pmtTyCd'];
  columnsToDisplayWithExpand = [...this.columnsToDisplay, 'expand'];
  dataSource = new MatTableDataSource([]);
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator = Object.create(null);
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
  constructor(public service:CoreService,private fb: FormBuilder,private _formBuilder: FormBuilder,public activated:ActivatedRoute,private toastr: ToastrService,public dialog: MatDialog,public router:Router) { }

 ngOnInit(): void {
  this.form = this.fb.group({
    bhfId: ['', Validators.required],
    lastReqDt:['20180524000000', Validators.required],
  });
  this.getBranchs();

 }

 getBranchs(){
  this.loading=true
  this.service.getBranchs().subscribe((res)=>{
    this.branchs=res.data
    this.loading=false
  },(err)=>{
    this.loading=false
  })
}

onSubmit(){
  this.loading=true;
  this.service.getPurcahses(this.form.value).subscribe((res)=>{
    this.loading=false;
    this.toastr.success(res.resultMsg,'Success')
    if(res.data!=null){
    this.dataSource=new MatTableDataSource(res.data.saleList);
    this.dataSource.paginator=this.paginator;
    }
    
  },()=>{
    this.loading=false;
  })
}
convert(data:any){
console.log(data)
this.router.navigate(['/apps/purchase/detail/',data.id])
}
}
