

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
  selector: 'app-importlist',
  standalone: true,
  imports: [MaterialModule, FormsModule, ReactiveFormsModule,CommonModule,TablerIconsModule,NgxLoadingModule],
  templateUrl: './importlist.component.html',
  styleUrl: './importlist.component.scss'
})
export class ImportlistComponent implements OnInit{
  dataSource = new MatTableDataSource<any>([]);
  form: FormGroup;
  branchs:any=[];
  loading=false;
  displayedColumns: string[] = [
    'sn',
    'action',
    'itemNm',
    'totWt',
    'netWt',
    'qty',
    'taskCd',
    'dclNo',
    'hsCd',
    'agntNm',
    'spplrNm'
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
      this.service.getImports(this.form.value).subscribe((res)=>{
        if (res.data !=null){
        this.dataSource=new MatTableDataSource(res.data.itemList)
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


  openDialog(action: string, obj: any): void {
    obj.action = action;
    const dialogRef = this.dialog.open(updateItem, {
      data: obj,
    });
    dialogRef.afterClosed().subscribe((result:any) => {
      if (result.event === 'ADD') {
        this.loading=true;
        this.service.updateImports(result.data).subscribe((res)=>{
          console.log('dddd',res);
          this.toastr.success(res.resultMsg,'Success')
          this.service.getImports(this.form.value).subscribe((res)=>{
            if (res.data !=null){
            this.dataSource=new MatTableDataSource(res.data.itemList)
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
          this.loading=false;
        },(err)=>{
          this.loading=false;
        })
      }else{
  
      }
    });
  }
  
}



@Component({
  selector: 'app-update-import',
  templateUrl: 'update-import.html',
  standalone: true,
  imports: [
    MaterialModule,
    ReactiveFormsModule,
    CommonModule,
    NgxLoadingModule
  ],
})
export class updateItem {
  action:string='ADD'
  local_data:any={}
  branchs:any=[]
  loading=false;
  user:any={}
  filteredItems:any = [];
  statuses=[{"cd": "1", "cdNm": "Unsent", "useYn": "Y", "cdDesc": null, "srtOrd": 1, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}, {"cd": "2", "cdNm": "Waiting", "useYn": "Y", "cdDesc": null, "srtOrd": 2, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}, {"cd": "3", "cdNm": "Approved", "useYn": "Y", "cdDesc": null, "srtOrd": 3, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}, {"cd": "4", "cdNm": "Cancelled", "useYn": "Y", "cdDesc": null, "srtOrd": 4, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}]
  items:any=[];
  constructor(
    public dialogRef: MatDialogRef<updateItem>,
    @Inject(MAT_DIALOG_DATA) public data:any,
    private _formBuilder: FormBuilder,
    public service:CoreService
  ) {
    this.getBranchs();
    this.getItems();
    const userData:any= localStorage.getItem('user');
    if (userData !== null) {
      const user = JSON.parse(userData);
      this.user = user;
  } else {
      console.error('User data not found in localStorage');
  }
  console.log('xxxx',data)
    this.form.patchValue({taskCd:data.taskCd,dclDe:data.dclDe,itemSeq:data.itemSeq,imptItemSttsCd:data.imptItemsttsCd,hsCd:data.hsCd,modrNm:this.user.first_name,modrId:this.user.first_name,quantity:data.qty})
  }

   form = this._formBuilder.group({
    bhfId: ['', Validators.required],
    taskCd: ['', Validators.required],
    dclDe: ['', Validators.required],
    itemSeq: ['', Validators.required],
    hsCd: ['', Validators.required],
    itemClsCd: ['', Validators.required],
    itemCd: ['', Validators.required],
    imptItemSttsCd: ['', Validators.required],
    quantity: ['', Validators.required],
    remark: ['Imports Mapping',Validators.required],
    modrNm: [''],
    modrId: ['']
  });

  filterItems(event: any) {
    const value = event.target.value.toLowerCase();
    const filterValue = value.toLowerCase();
    this.filteredItems= this.items.filter(
      (unit:any) =>
        unit.itemCd.toLowerCase().includes(filterValue) ||
        unit.itemNm.toLowerCase().includes(filterValue)
    );
  }

 getBranchs(){
  this.service.getBranchs().subscribe((res)=>{
    this.branchs=res.data
    this.loading=false
  },(err)=>{
    this.loading=false
  })
}
onNoClick(): void {
  this.dialogRef.close();
}
updateImport(): void {
  this.dialogRef.close({ event: this.action, data:this.form.value});
}

onOptionSelected(event: MatAutocompleteSelectedEvent){
    
  let selectedOption = event.option.value;
  let obj:any=this.items.find((obj:any)=>obj.itemCd==selectedOption)
  this.form.patchValue({itemClsCd:obj.itemClsCd})
  
}

getItems(){
  this.service.getItems().subscribe((res)=>{
    res = res.filter((obj:any)=>obj.itemClsCd !='99020000')
    this.items=res;

  })
}

}