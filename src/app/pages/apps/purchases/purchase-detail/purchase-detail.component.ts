import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { TablerIconsModule } from 'angular-tabler-icons';
import { NgxLoadingModule } from 'ngx-loading';
import { ToastrService } from 'ngx-toastr';
import { MaterialModule } from 'src/app/material.module';
import { CoreService } from 'src/app/services/core.service';

@Component({
  selector: 'app-purchase-detail',
  standalone: true,
  imports: [MaterialModule, FormsModule, ReactiveFormsModule,CommonModule,TablerIconsModule,NgxLoadingModule],
  templateUrl: './purchase-detail.component.html',
  styleUrl: './purchase-detail.component.scss'
})
export class PurchaseDetailComponent {
  itemForm:FormGroup;
  invoiceForm:FormGroup;
  branchs:any=[];
  user:any={};
  loading=false;
  filteredItems:any=[];
  dataSource = new MatTableDataSource<any>([]);
  displayedColumns: string[] = [
    'name',
    'code',
    'unitPrice',
    'quantity',
    'package',
    'splyAmt',
    'total',
    'action'
  ];
  items:any=[];
  tax_types=[{"cd": "A", "cdNm": "A-Exempt", "useYn": "Y", "cdDesc": "A-Exempt", "srtOrd": 1, "userDfnCd1": "0", "userDfnCd2": "A-EX", "userDfnCd3": null}, {"cd": "B", "cdNm": "A-Exempt", "useYn": "Y", "cdDesc": "A-Exempt", "srtOrd": 2, "userDfnCd1": "16", "userDfnCd2": "B-16%", "userDfnCd3": null}, {"cd": "C", "cdNm": "C-Zero Rated", "useYn": "Y", "cdDesc": "C-Zero Rated", "srtOrd": 3, "userDfnCd1": "0", "userDfnCd2": "TAX C", "userDfnCd3": null}, {"cd": "E", "cdNm": "E-VAT 8%", "useYn": "Y", "cdDesc": "E-VAT 8%", "srtOrd": 4, "userDfnCd1": "8", "userDfnCd2": "E-8%", "userDfnCd3": null}, {"cd": "D", "cdNm": "D-Non VAT", "useYn": "Y", "cdDesc": "D-Non VAT", "srtOrd": 5, "userDfnCd1": "0", "userDfnCd2": "TAX D", "userDfnCd3": null}]
  sale_status=[{"cd": "01", "cdNm": "Wait for Approval", "useYn": "Y", "cdDesc": null, "srtOrd": 1, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}, {"cd": "02", "cdNm": "Approved", "useYn": "Y", "cdDesc": null, "srtOrd": 2, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}, {"cd": "03", "cdNm": "Cancel Requested", "useYn": "Y", "cdDesc": null, "srtOrd": 3, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}, {"cd": "04", "cdNm": "Canceled", "useYn": "Y", "cdDesc": null, "srtOrd": 4, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}, {"cd": "05", "cdNm": "Refunded", "useYn": "Y", "cdDesc": null, "srtOrd": 5, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}, {"cd": "06", "cdNm": "Transferred", "useYn": "Y", "cdDesc": null, "srtOrd": 6, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}]
  transactions_types=[{"cd": "C", "cdNm": "Copy", "useYn": "Y", "cdDesc": "Copy", "srtOrd": 1, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}, {"cd": "N", "cdNm": "Normal", "useYn": "Y", "cdDesc": "Normal", "srtOrd": 2, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}, {"cd": "P", "cdNm": "Proforma", "useYn": "Y", "cdDesc": "Proforma", "srtOrd": 3, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}, {"cd": "T", "cdNm": "Training", "useYn": "Y", "cdDesc": "Training", "srtOrd": 4, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}]
  receipts=[{"cd": "S", "cdNm": "Invoice", "useYn": "Y", "cdDesc": "Invoice", "srtOrd": 10, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}, {"cd": "R", "cdNm": "Credit Note", "useYn": "Y", "cdDesc": "Credit Note", "srtOrd": 11, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}]
  payment_types = [{ "cd": "01", "cdNm": "CASH", "useYn": "Y", "cdDesc": "CASH", "srtOrd": 1, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "02", "cdNm": "CREDIT", "useYn": "Y", "cdDesc": "CREDIT", "srtOrd": 2, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "03", "cdNm": "CASH/CREDIT", "useYn": "Y", "cdDesc": "CASH/CREDIT", "srtOrd": 3, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "04", "cdNm": "BANK CHECK", "useYn": "Y", "cdDesc": "BANK CHECK PAYMENT", "srtOrd": 4, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "05", "cdNm": "DEBIT&CREDIT CARD", "useYn": "Y", "cdDesc": "PAYMENT USING CARD", "srtOrd": 5, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "06", "cdNm": "MOBILE MONEY", "useYn": "Y", "cdDesc": "ANY TRANSACTION USING MOBILE MONEY SYSTEM", "srtOrd": 6, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "07", "cdNm": "OTHER", "useYn": "Y", "cdDesc": "OTHER MEANS OF PAYMENT", "srtOrd": 7, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }]
  purchase_statuses=[{"cd": "01", "cdNm": "Wait for Approval", "useYn": "Y", "cdDesc": null, "srtOrd": 1, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}, {"cd": "02", "cdNm": "Approved", "useYn": "Y", "cdDesc": null, "srtOrd": 2, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}, {"cd": "03", "cdNm": "Cancel Requested", "useYn": "Y", "cdDesc": null, "srtOrd": 3, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}, {"cd": "04", "cdNm": "Canceled", "useYn": "Y", "cdDesc": null, "srtOrd": 4, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}, {"cd": "05", "cdNm": "Refunded", "useYn": "Y", "cdDesc": null, "srtOrd": 5, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}, {"cd": "06", "cdNm": "Transferred", "useYn": "Y", "cdDesc": null, "srtOrd": 6, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}]
  grandTotal: number;
  vat: number;
  subTotal: number;
  constructor(
    private fb: FormBuilder,
    private router: Router,
    public dialog: MatDialog,
    public service:CoreService,
    public toast:ToastrService,
    public ActivatedRoute:ActivatedRoute,
    public toastr:ToastrService
    
  ) {
    


  }
ngOnInit(): void {

  this.getItems();
  const userData:any= localStorage.getItem('user');
  if (userData !== null) {
    const user = JSON.parse(userData);
    this.user = user;
} else {
    console.error('User data not found in localStorage');
}
  this.getBranch();
  this.invoiceForm = this.fb.group({
    bhfId: ['00'],
    invcNo: [1],
    orgInvcNo: [0],
    spplrTin: [null],
    spplrBhfId: [null],
    spplrNm: [null],
    spplrInvcNo: [null],
    regTyCd: ['M'],
    pchsTyCd: ['N'],
    rcptTyCd: ['P'],
    pmtTyCd: ['01'],
    ocrnDt:[''],
    pchsSttsCd: ['02'],
    cfmDt: [''],
    pchsDt: [''],
    salesDt:[''],
    wrhsDt: [''],
    cnclReqDt: [''],
    cnclDt: [''],
    rfdDt: [''],
    totItemCnt: [2],
    taxblAmtA: [0],
    taxblAmtB: [0],
    taxblAmtC: [0],
    taxblAmtD: [0],
    taxblAmtE: [0],
    taxRtA: [0],
    taxRtB: [0],
    taxRtC: [0],
    taxRtD: [0],
    taxRtE: [0],
    taxAmtA: [0],
    taxAmtB: [0],
    taxAmtC: [0],
    taxAmtD: [0],
    taxAmtE: [0],
    totTaxblAmt: [0],
    totTaxAmt: [0],
    totAmt: [0],
    remark: [null],
    regrId: [this.user.first_name, Validators.required],
    regrNm: [this.user.first_name, Validators.required],
    modrNm: [this.user.first_name, Validators.required],
    modrId: [this.user.first_name, Validators.required],
  });

  this.itemForm = this.fb.group({
    dcRt: [0,Validators.required],
    dcAmt:[0, Validators.required],
    taxblAmt:[0],
    taxAmt:[0],
    totAmt:[0],
    taxTyCd:[''],
    itemNm: ['', Validators.required],
    itemClsCd:['', Validators.required],
    pkgUnitCd:['', Validators.required],
    qtyUnitCd:['', Validators.required],
    bcd:[''],
    splyAmt:['',Validators.required],
    spplrItemClsCd:[null],
    spplrItemCd:[null],
    spplrItemNm:[null],
    pkg:[1],
    qty: [1, [Validators.required, Validators.min(1)]],
    itemCd:['', Validators.required],
    prc: [0, [Validators.required, Validators.min(0)]]
  });
  this.service.getPurchaseList(this.ActivatedRoute.snapshot.params['id']).subscribe((res)=>{
    this.dataSource.data=res.itemList;
    this.invoiceForm.patchValue(res);
  })

}
getBranch(){
  this.service.getBranchList().subscribe((res)=>{
    this.branchs=res
  })

}



filterItems(event: any) {
  const value = event.target.value.toLowerCase();
  const filterValue = value.toLowerCase();
  this.filteredItems= this.items.filter(
    (unit:any) =>
      unit.itemCd.toLowerCase().includes(filterValue) ||
      unit.itemNm.toLowerCase().includes(filterValue)
  );
}

getItems(){
  this.service.getItems().subscribe((res)=>{
    this.items=res;
  })
}

addItem(){

}

onOptionSelected(event: MatAutocompleteSelectedEvent){
    
  let selectedOption = event.option.value;
  let obj:any=this.items.find((obj:any)=>obj.itemCd==selectedOption)
  let tax:any=this.tax_types.find((obj1)=>obj1.cd==obj.taxTyCd)
  this.itemForm.patchValue({prc:obj.dftPrc,bcd:obj.bcd,itemCd:obj.itemCd,itemNm:obj.itemNm,itemClsCd:obj.itemClsCd,pkgUnitCd:obj.pkgUnitCd,qtyUnitCd:obj.qtyUnitCd,taxAmt:parseInt(tax.userDfnCd1),taxTyCd:obj.taxTyCd,splyAmt:parseInt(obj.dftPrc)*parseFloat(this.itemForm.get('qty')?.value)})
  console.log(this.itemForm.value)
}
deleteRow(rowIndex: number) {
  const data = this.dataSource.data;
  data.splice(rowIndex, 1);
  this.dataSource.data=data
  this.grandTotal=0;
  this.vat=0
  data.forEach(element => {
    this.grandTotal+=element.totAmt
    this.vat+=element.taxAmt
  });

  this.subTotal = this.grandTotal - this.vat;

}


onAddRow(): void {
  let data=this.itemForm.value
  data.totAmt=parseFloat(data.prc) * parseFloat(data.qty)
  data.taxblAmt=parseFloat(data.prc) * parseFloat(data.qty)
  data.taxAmt=parseFloat(data.taxAmt)/100 * parseFloat(data.taxblAmt)
  let obj = this.dataSource.data
  obj.push(data);
  this.grandTotal=0;
  this.vat=0
  obj.forEach(element => {
    this.grandTotal+=element.totAmt
    this.vat+=element.taxAmt
  });
  this.dataSource.data=obj
  this.itemForm.reset();
}
submit(){
  this.loading=true
  let invoice=this.invoiceForm.value
  invoice.id=this.ActivatedRoute.snapshot.params['id']
  let data = this.dataSource.data.filter((obj)=>obj.import !=undefined)
  invoice.itemList=data
  invoice.totItemCnt=data.length
  invoice.itemList.forEach((element:any,index:any) => {
    element['itemSeq']=index+1
  });
  console.log(invoice)
  this.service.purchaseConversion(invoice).subscribe((res)=>{
    this.toast.success('Mapped Purchase','Success')
    this.dataSource.data=[];
    this.loading=false;
    this.router.navigateByUrl('/apps/purchase/list')
  },(err)=>{
    this.loading=false;
    this.toast.error(err.error.msg,'Request Failed')
  })
}



}

