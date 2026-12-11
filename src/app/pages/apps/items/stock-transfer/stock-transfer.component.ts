import { CommonModule, DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatTableDataSource } from '@angular/material/table';
import { TablerIconsModule } from 'angular-tabler-icons';
import { NgxLoadingModule } from 'ngx-loading';
import { ToastrService } from 'ngx-toastr';
import { MaterialModule } from 'src/app/material.module';
import { CoreService } from 'src/app/services/core.service';

@Component({
  selector: 'app-stock-transfer',
  standalone: true,
  imports: [MaterialModule, FormsModule, ReactiveFormsModule, CommonModule, TablerIconsModule, NgxLoadingModule,],
  templateUrl: './stock-transfer.component.html',
  styleUrl: './stock-transfer.component.scss'
})
export class StockTransferComponent implements OnInit {
  form: FormGroup;
  itemForm:FormGroup;
  loading = true;
  branchs: any = [];
  transfer_branchs: any = [];
  items:any=[];
  user:any={};
  dataSource = new MatTableDataSource<any>([]);
  filteredItems:any=[];
  displayedColumns: string[] = [
    'name',
    'code',
    'unitPrice',
    'quantity',
    'total',
    'discount',
    'delete'
  ];
  tax_types=[{"cd": "A", "cdNm": "A-Exempt", "useYn": "Y", "cdDesc": "A-Exempt", "srtOrd": 1, "userDfnCd1": "0", "userDfnCd2": "A-EX", "userDfnCd3": null}, {"cd": "B", "cdNm": "A-Exempt", "useYn": "Y", "cdDesc": "A-Exempt", "srtOrd": 2, "userDfnCd1": "16", "userDfnCd2": "B-16%", "userDfnCd3": null}, {"cd": "C", "cdNm": "C-Zero Rated", "useYn": "Y", "cdDesc": "C-Zero Rated", "srtOrd": 3, "userDfnCd1": "0", "userDfnCd2": "TAX C", "userDfnCd3": null}, {"cd": "E", "cdNm": "E-VAT 8%", "useYn": "Y", "cdDesc": "E-VAT 8%", "srtOrd": 4, "userDfnCd1": "8", "userDfnCd2": "E-8%", "userDfnCd3": null}, {"cd": "D", "cdNm": "D-Non VAT", "useYn": "Y", "cdDesc": "D-Non VAT", "srtOrd": 5, "userDfnCd1": "0", "userDfnCd2": "TAX D", "userDfnCd3": null}]
  stock_types = [{ "cd": "01", "cdNm": "Import", "useYn": "Y", "cdDesc": null, "srtOrd": 1, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "02", "cdNm": "Purchase", "useYn": "Y", "cdDesc": null, "srtOrd": 2, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "03", "cdNm": "Return", "useYn": "Y", "cdDesc": null, "srtOrd": 3, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "04", "cdNm": "Stock Movement", "useYn": "Y", "cdDesc": null, "srtOrd": 4, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "05", "cdNm": "Processing", "useYn": "Y", "cdDesc": null, "srtOrd": 5, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "06", "cdNm": "Adjustment", "useYn": "Y", "cdDesc": null, "srtOrd": 6, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "11", "cdNm": "Sale", "useYn": "Y", "cdDesc": null, "srtOrd": 11, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "12", "cdNm": "Return", "useYn": "Y", "cdDesc": null, "srtOrd": 12, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "13", "cdNm": "Stock Movement", "useYn": "Y", "cdDesc": null, "srtOrd": 13, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "14", "cdNm": "Processing", "useYn": "Y", "cdDesc": null, "srtOrd": 14, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "15", "cdNm": "Discarding", "useYn": "Y", "cdDesc": null, "srtOrd": 15, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "16", "cdNm": "Adjustment", "useYn": "Y", "cdDesc": null, "srtOrd": 16, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }]
  constructor(private fb: FormBuilder, public service: CoreService, public toastr: ToastrService,public datePipe:DatePipe) { }

  ngOnInit(): void {
    this.getBranchs();
    this.getItems();
    const userData:any= localStorage.getItem('user');
    if (userData !== null) {
      const user = JSON.parse(userData);
      this.user = user;
  } else {
      console.error('User data not found in localStorage');
  }
    this.form = this.fb.group({
      bhfId: ['', Validators.required],
      tin:['', Validators.required],
      sarNo: ['', Validators.required],
      orgSarNo: ['', Validators.required],
      regTyCd: ['M', Validators.required],
      custTin: [''],
      custNm: [''],
      custBhfId: ['',Validators.required],
      sarTyCd: ['13', Validators.required],
      ocrnDt: ['', Validators.required],
      totItemCnt: ['',],
      totTaxblAmt: [''],
      totTaxAmt: ['',],
      totAmt: [''],
      remark: [''],
      regrId: [this.user.first_name, Validators.required],
      regrNm: [this.user.first_name, Validators.required],
      modrNm: [this.user.first_name, Validators.required],
      modrId: [this.user.first_name, Validators.required],
    });

    this.itemForm = this.fb.group({
  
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
      itemExprDt:[null],
      totDcAmt:[0],
      pkg:[null],
      qty: [1, [Validators.required, Validators.min(1)]],
      itemCd:['', Validators.required],
      prc: [0, [Validators.required, Validators.min(0)]]
    });
  }
  getBranchs() {
    this.loading = true
    this.service.companyBranchs().subscribe((res) => {
      this.transfer_branchs = res.filter((obj:any)=>obj.bhfId!='00')
      this.branchs = res.filter((obj:any)=>obj.bhfId=='00')
      if (this.transfer_branchs.length){
        this.form.patchValue({custTin:this.branchs[0].tin,custNm:this.branchs[0].company.name,tin:this.branchs[0].tin})
      }
      this.loading = false
    })
  }

 

  onSubmit() {
    if (this.form.valid) {
      let data = this.form.value
      let obj = this.dataSource.data
      let total=0.0
      let tax =0.0
      obj.forEach((element,index)=> {
        element['itemSeq']=index+1
        total +=parseFloat(element['taxblAmt'])
        tax +=parseFloat(element['taxAmt'])
      });
      data.itemList=obj
      data['totItemCnt']=obj.length
      data['totAmt']=total
      data['totTaxblAmt']=total
      data['totTaxAmt']=tax
      data['ocrnDt']=this.datePipe.transform(data.ocrnDt,'yyyyMMdd')
      console.log(data)
      this.loading=true
      this.service.transferStock(data).subscribe((res)=>{
        this.loading=false;
        this.toastr.success(res.resultMsg,'Success')
      },(err)=>{
        this.loading=false;
        this.toastr.error(err.error.resultMsg,'Request Failed')
      })
    
    } else {
      // Handle invalid form
    }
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
  
  onOptionSelected(event: MatAutocompleteSelectedEvent){
    let selectedOption = event.option.value;
    let obj:any=this.items.find((obj:any)=>obj.itemCd==selectedOption)
    let tax:any=this.tax_types.find((obj1)=>obj1.cd==obj.taxTyCd)
    this.itemForm.patchValue({prc:obj.dftPrc,itemCd:obj.itemCd,itemNm:obj.itemNm,itemClsCd:obj.itemClsCd,pkgUnitCd:obj.pkgUnitCd,bcd:obj.bcd,qtyUnitCd:obj.qtyUnitCd,taxAmt:parseInt(tax.userDfnCd1),taxTyCd:obj.taxTyCd})
    
  }
  getItems(){
    this.service.getItems().subscribe((res)=>{
      this.items=res;
    })
  }

  onAddRow(): void {
    let data=this.itemForm.value
    data.pkg=data.qty
    data.totAmt=parseFloat(data.prc) * parseFloat(data.qty)
    data.taxblAmt=parseFloat(data.prc) * parseFloat(data.qty)
    data.taxAmt=parseFloat(data.taxAmt)/100 * parseFloat(data.taxblAmt)
    data['splyAmt']=data.totAmt
    let obj = this.dataSource.data
    obj.push(data);
    this.form.patchValue({orgSarNo:this.dataSource.data.length,sarNo:this.dataSource.data.length})
    this.dataSource.data=obj
    this.itemForm.reset();
  }

  deleteRow(rowIndex: number) {
    const data = this.dataSource.data;
    data.splice(rowIndex, 1); 
    this.dataSource.data=data
    this.form.patchValue({orgSarNo:this.dataSource.data.length,sarNo:this.dataSource.data.length})
  }
}
