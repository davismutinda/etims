import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { UntypedFormGroup, UntypedFormBuilder, Validators, FormControl, UntypedFormArray, NgForm, FormGroup } from '@angular/forms';
import { order, InvoiceList } from '../invoice';
import { ServiceinvoiceService } from '../serviceinvoice.service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { AddedDialogComponent } from './added-dialog/added-dialog.component';
import { CoreService } from 'src/app/services/core.service';
import { MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatTableDataSource } from '@angular/material/table';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-add-invoice',
  templateUrl: './add-invoice.component.html'
})
export class AppAddInvoiceComponent implements OnInit {
  addForm: UntypedFormGroup | any;
  rows: UntypedFormArray;
  loading=false;
  discount=0;
  invoice:any ={
    "tin": "",
    "bhfId": "",
    "invcNo": 0,
    "orgInvcNo": 0,
    "custTin": "",
    "custNm": "",
    "salesTyCd": "",
    "rcptTyCd": "",
    "pmtTyCd": "",
    "salesSttsCd": "",
    "cfmDt": "",
    "salesDt": "",
    "stockRlsDt": "",
    "cnclReqDt": null,
    "cnclDt": null,
    "rfdDt": null,
    "rfdRsnCd": null,
    "totItemCnt": 0,
    "taxblAmtA": 0,
    "taxblAmtB": 0,
    "taxblAmtC": 0,
    "taxblAmtD": 0,
    "taxblAmtE": 0,
    "taxRtA": 0,
    "taxRtB": 0,
    "taxRtC": 0,
    "taxRtD": 0,
    "taxRtE": 0,
    "taxAmtA": 0,
    "taxAmtB": 0,
    "taxAmtC": 0,
    "taxAmtD": 0,
    "taxAmtE": 0,
    "totTaxblAmt": 0,
    "totTaxAmt": 0,
    "totAmt": 0,
    "remark": null,
    "regrId": "",
    "regrNm": "",
    "modrId": "",
    "modrNm": "",
    "receipt": {
        "custTin": "",
        "custMblNo": null,
        "rptNo": '',
        "trdeNm": "",
        "adrs": "",
        "topMsg": "Shopwithus",
        "btmMsg": "Welcome",
        "prchrAcptcYn": "N"
    },
    "itemList": [
        {
            "itemSeq": 0,
            "itemCd": "",
            "itemClsCd": "",
            "itemNm": "",
            "bcd": null,
            "pkgUnitCd": "",
            "pkg": 0,
            "qtyUnitCd": "",
            "qty": 0,
            "prc": 0,
            "splyAmt": 0,
            "dcRt": 0,
            "dcAmt": 0,
            "isrccCd": null,
            "isrccNm": null,
            "isrcRt": null,
            "isrcAmt": null,
            "taxTyCd": "",
            "taxblAmt": 0,
            "taxAmt": 0,
            "totAmt": 0
        }
    ]
};

  branchs:any[]=[];
  items:any[]=[];
  subTotal = 0;
  vat = 0;
  invoiceForm:FormGroup;
  grandTotal = 0;
  filteredItems:any = [];
  itemForm: FormGroup;
  displayedColumns: string[] = [
    'name',
    'code',
    'unitPrice',
    'quantity',
    'total',
    'delete'
  ];
  tax_types=[{"cd": "A", "cdNm": "A-Exempt", "useYn": "Y", "cdDesc": "A-Exempt", "srtOrd": 1, "userDfnCd1": "0", "userDfnCd2": "A-EX", "userDfnCd3": null}, {"cd": "B", "cdNm": "A-Exempt", "useYn": "Y", "cdDesc": "A-Exempt", "srtOrd": 2, "userDfnCd1": "16", "userDfnCd2": "B-16%", "userDfnCd3": null}, {"cd": "C", "cdNm": "C-Zero Rated", "useYn": "Y", "cdDesc": "C-Zero Rated", "srtOrd": 3, "userDfnCd1": "0", "userDfnCd2": "TAX C", "userDfnCd3": null}, {"cd": "E", "cdNm": "E-VAT 8%", "useYn": "Y", "cdDesc": "E-VAT 8%", "srtOrd": 4, "userDfnCd1": "8", "userDfnCd2": "E-8%", "userDfnCd3": null}, {"cd": "D", "cdNm": "D-Non VAT", "useYn": "Y", "cdDesc": "D-Non VAT", "srtOrd": 5, "userDfnCd1": "0", "userDfnCd2": "TAX D", "userDfnCd3": null}]
  sale_status=[{"cd": "01", "cdNm": "Wait for Approval", "useYn": "Y", "cdDesc": null, "srtOrd": 1, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}, {"cd": "02", "cdNm": "Approved", "useYn": "Y", "cdDesc": null, "srtOrd": 2, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}, {"cd": "03", "cdNm": "Cancel Requested", "useYn": "Y", "cdDesc": null, "srtOrd": 3, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}, {"cd": "04", "cdNm": "Canceled", "useYn": "Y", "cdDesc": null, "srtOrd": 4, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}, {"cd": "05", "cdNm": "Refunded", "useYn": "Y", "cdDesc": null, "srtOrd": 5, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}, {"cd": "06", "cdNm": "Transferred", "useYn": "Y", "cdDesc": null, "srtOrd": 6, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}]
  transactions_types=[{"cd": "C", "cdNm": "Copy", "useYn": "Y", "cdDesc": "Copy", "srtOrd": 1, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}, {"cd": "N", "cdNm": "Normal", "useYn": "Y", "cdDesc": "Normal", "srtOrd": 2, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}, {"cd": "P", "cdNm": "Proforma", "useYn": "Y", "cdDesc": "Proforma", "srtOrd": 3, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}, {"cd": "T", "cdNm": "Training", "useYn": "Y", "cdDesc": "Training", "srtOrd": 4, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}]
  receipts=[{"cd": "S", "cdNm": "Invoice", "useYn": "Y", "cdDesc": "Invoice", "srtOrd": 10, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}, {"cd": "R", "cdNm": "Credit Note", "useYn": "Y", "cdDesc": "Credit Note", "srtOrd": 11, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null}]
  payment_types = [{ "cd": "01", "cdNm": "CASH", "useYn": "Y", "cdDesc": "CASH", "srtOrd": 1, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "02", "cdNm": "CREDIT", "useYn": "Y", "cdDesc": "CREDIT", "srtOrd": 2, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "03", "cdNm": "CASH/CREDIT", "useYn": "Y", "cdDesc": "CASH/CREDIT", "srtOrd": 3, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "04", "cdNm": "BANK CHECK", "useYn": "Y", "cdDesc": "BANK CHECK PAYMENT", "srtOrd": 4, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "05", "cdNm": "DEBIT&CREDIT CARD", "useYn": "Y", "cdDesc": "PAYMENT USING CARD", "srtOrd": 5, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "06", "cdNm": "MOBILE MONEY", "useYn": "Y", "cdDesc": "ANY TRANSACTION USING MOBILE MONEY SYSTEM", "srtOrd": 6, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "07", "cdNm": "OTHER", "useYn": "Y", "cdDesc": "OTHER MEANS OF PAYMENT", "srtOrd": 7, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }]
  dataSource = new MatTableDataSource<any>([]);

  constructor(
    private fb: UntypedFormBuilder,
    private router: Router,
    public dialog: MatDialog,
    public service:CoreService,
    public toast:ToastrService,
    private cdr: ChangeDetectorRef
    
  ) {
    
    this.invoice.status = 'Draft';


  }

  ngOnInit(): void {

  this.initForm()
    this.itemForm = this.fb.group({
      dcRt: [0],
      dcAmt:[0],
      taxblAmt:[0],
      taxAmt:[0],
      totAmt:[0],
      taxTyCd:[''],
      itemNm: ['', Validators.required],
      itemClsCd:['', Validators.required],
      pkgUnitCd:['', Validators.required],
      qtyUnitCd:['', Validators.required],
      bcd:[''],
      splyAmt:['',],
      isrccCd:[null],
      isrccNm:[null],
      isrcRt:[null],
      isrcAmt:[null],
      pkg:[null],
      qty: [1, [Validators.required, Validators.min(1)]],
      itemCd:['', Validators.required],
      prc: [0, [Validators.required, Validators.min(0)]]
    });
    this.getBranch();
    this.getItems();
  }
initForm(){
  this.invoiceForm = this.fb.group({
    bhfId: ['',Validators.required],
    invcNo: [0],
    orgInvcNo: [0],
    custTin: [''],
    custNm: [''],
    salesTyCd: ['',Validators.required],
    rcptTyCd: ['',Validators.required],
    pmtTyCd: ['',Validators.required],
    salesSttsCd: ['',Validators.required],
    cfmDt: [''],
    salesDt:[''],
    created_time:[this.getCurrentTimeString(),Validators.required],
    stockRlsDt: [''],
    cnclReqDt: [null],
    cnclDt: [null],
    rfdDt: [null],
    rfdRsnCd: [null],
    totItemCnt: [0],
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
    regrId: [''],
    regrNm: [''],
    modrId: [''],
    modrNm: [''],
    receipt: this.fb.group({
      custTin: [''],
      custMblNo: [null],
      rptNo: [0],
      trdeNm: [''],
      adrs: [''],
      topMsg: ['Welcome'],
      btmMsg: [''],
      prchrAcptcYn: ['1']
    })
  });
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
  getBranch(){
    this.service.getBranchList().subscribe((res)=>{
      this.branchs=res.results
    })

  }
  onSubmit(){

  }


  getCurrentTimeString(): string {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
  }

  combineDateTime() {
    const date = this.invoiceForm.value.salesDt;
    const time = this.invoiceForm.value.created_time;

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    // time is a string "HH:MM"
    const formattedDateTime = `${year}-${month}-${day} ${time}:00`;

    console.log('Final DateTime:', formattedDateTime);
    return formattedDateTime

    // Here you can now send `formattedDateTime` to your backend
  }

  onAddRow(): void {
    let data=this.itemForm.value
    console.log(data)
    let taxRate=data.taxAmt
    console.log(((parseFloat(data.prc) * parseFloat(data.qty)) *100)/(100+parseFloat(taxRate)))
    console.log(((parseFloat(data.prc) * parseFloat(data.qty)) * parseFloat(taxRate) )/(100+parseFloat(taxRate)))
    data.totAmt=parseFloat(data.prc) * parseFloat(data.qty)
    data.taxblAmt=(((parseFloat(data.prc) * parseFloat(data.qty)) *100)/(100+parseFloat(taxRate))).toFixed(2)
    data.taxAmt=(((parseFloat(data.prc) * parseFloat(data.qty)) * parseFloat(taxRate) )/(100+parseFloat(taxRate))).toFixed(2)
    let obj = this.dataSource.data.slice()
    obj.push(data);
    this.grandTotal=0;
    this.vat=0
    obj.forEach(element => {
      this.grandTotal+=element.totAmt
      this.vat+=parseFloat(element.taxAmt)
    });
    this.dataSource = new MatTableDataSource(obj);
    this.cdr.detectChanges();
    this.itemForm.reset();
  }
  deleteRow(rowIndex: number) {
    const data = this.dataSource.data.slice();
    data.splice(rowIndex, 1); // Remove row from data array
    this.dataSource.data=data
    this.grandTotal=0;
    this.vat=0
    data.forEach(element => {
      this.grandTotal+=element.totAmt
      this.vat+=element.taxAmt
    });
  
    this.subTotal = this.grandTotal - this.vat;
 
  }

 
  onOptionSelected(event: MatAutocompleteSelectedEvent){
    
    let selectedOption = event.option.value;
    let obj:any=this.items.find((obj)=>obj.itemCd==selectedOption)
    let tax:any=this.tax_types.find((obj1)=>obj1.cd==obj.taxTyCd)
    this.itemForm.patchValue({prc:obj.dftPrc,itemCd:obj.itemCd,itemNm:obj.itemNm,itemClsCd:obj.itemClsCd,pkgUnitCd:obj.pkgUnitCd,bcd:obj.bcd,qtyUnitCd:obj.qtyUnitCd,taxAmt:parseInt(tax.userDfnCd1),taxTyCd:obj.taxTyCd})
    console.log('ddd',this.itemForm.value)
  }
  itemsChanged(): void {
    let total: number = 0;
  
    this.subTotal = total;
    this.vat = this.subTotal / 10;
    this.grandTotal = this.subTotal + this.vat;
  }


  getItems(){
    this.service.getItems().subscribe((res)=>{
      this.items=res.results;
    })
  }
  submit(){
    this.invoice=this.invoiceForm.value
    this.loading=true
    this.invoice.itemList=this.dataSource.data
    this.invoice.totItemCnt=this.dataSource.data.length
    this.invoice.itemList.forEach((element:any,index:any) => {
      element['itemSeq']=index+1
    });
    this.invoice.salesDt =this.combineDateTime()
    console.log(this.invoice)
    this.service.createInvoice(this.invoice).subscribe((res)=>{
      this.toast.success(res.resultMsg,'Success');
      this.initForm();
      this.dataSource.data=[];
      this.loading=false;
    },(err)=>{
      this.loading=false;
      this.toast.error(err.error.msg,'Request Failed')
    })
  }
}
