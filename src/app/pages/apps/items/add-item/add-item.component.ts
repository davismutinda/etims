import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { TablerIconsModule } from 'angular-tabler-icons';
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
  FormGroup
} from '@angular/forms';
import { MaterialModule } from 'src/app/material.module';
import { CoreService } from 'src/app/services/core.service';
import { NgxLoadingModule } from 'ngx-loading';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-add-item',
  standalone: true,
  imports: [MaterialModule, FormsModule, ReactiveFormsModule,CommonModule,TablerIconsModule,NgxLoadingModule],
  templateUrl: './add-item.component.html',
  styleUrl: './add-item.component.scss'
})
export class AddItemComponent  implements OnInit{
  itemForm:FormGroup;
  branchs:any=[];
  item_types:any=[];
  package_units:any=[];
  quantity_units:any=[];
  countres:any=[];
  taxes:any=[];
  filteredPackageUnits:any = [];
  filteredQuantityUnits:any = [];
  filteredCountries:any = [];
  filteredClassfication:any = [];
  code='';
  classfication=[];
  loading=false;
  user:any={};
  constructor(public service:CoreService,private _formBuilder: FormBuilder, public toastr:ToastrService) {}

  ngOnInit(): void {
    this.getBranch();
    this.getCodes();
    const userData:any= localStorage.getItem('user');
    if (userData !== null) {
      const user = JSON.parse(userData);
      this.user = user;
  } else {
      console.error('User data not found in localStorage');
  }
    this.itemForm = this._formBuilder.group({
      bhfId: ['', Validators.required],
      itemCd: ['', Validators.required],
      itemClsCd: ['', Validators.required],
      itemTyCd: ['', Validators.required],
      itemNm: ['', Validators.required],
      itemStdNm: ['',],
      orgnNatCd: ['', Validators.required],
      pkgUnitCd: ['', Validators.required],
      qtyUnitCd: ['', Validators.required],
      taxTyCd: ['', Validators.required],
      btchNo: [null],
      bcd: [null],
      dftPrc: [100, Validators.required],
      grpPrcL1: [100, Validators.required],
      grpPrcL2: [100, Validators.required],
      grpPrcL3: [100, Validators.required],
      grpPrcL4: [100, Validators.required],
      grpPrcL5: [null],
      addInfo: [null],
      qty: [null,Validators.required],
      sftyQty: [null],
      isrcAplcbYn: ['N', Validators.required],
      useYn: ['', Validators.required],
      regrId: [this.user.first_name, Validators.required],
      regrNm: [this.user.first_name, Validators.required],
      modrNm: [this.user.first_name, Validators.required],
      modrId: [this.user.first_name, Validators.required],
    });
    this.service.classfications().subscribe((res)=>{
      this.classfication=res.results;
    })
    this.service.generateCode().subscribe((res)=>{
      this.code=res.code
    })
    this.itemForm.valueChanges.subscribe(values=> {
      
     if((values.orgnNatCd !='') && (values.pkgUnitCd !='') && (values.qtyUnitCd !='') && (values.itemTyCd !='')){
      this.itemForm.patchValue({"itemCd":values.orgnNatCd+values.itemTyCd+values.pkgUnitCd+values.qtyUnitCd+this.code})
     }
    });
  }
  getBranch(){
    this.service.getBranchList().subscribe((res)=>{
      this.branchs=res.results
    })

  }
  filterPackageUnits(event: any) {
    const value = event.target.value.toLowerCase();
    const filterValue = value.toLowerCase();
    this.filteredPackageUnits = this.package_units.filter(
      (unit:any) =>
        unit.cd.toLowerCase().includes(filterValue) ||
        unit.cdNm.toLowerCase().includes(filterValue)
    );
  }

  filterQauantityUnits(event: any) {
    const value = event.target.value.toLowerCase();
    const filterValue = value.toLowerCase();
    this.filteredQuantityUnits= this.quantity_units.filter(
      (unit:any) =>
        unit.cd.toLowerCase().includes(filterValue) ||
        unit.cdNm.toLowerCase().includes(filterValue)
    );
  }
  filterCountry(event: any) {
    const value = event.target.value.toLowerCase();
    const filterValue = value.toLowerCase();
    this.filteredCountries= this.countres.filter(
      (unit:any) =>
        unit.cd.toLowerCase().includes(filterValue) ||
        unit.cdNm.toLowerCase().includes(filterValue)
    );
  }

  filterClassfication(event: any) {
    const value = event.target.value.toLowerCase();
    const filterValue = value.toLowerCase();
    this.filteredClassfication= this.classfication.filter(
      (unit:any) =>
        unit.itemClsCd.toLowerCase().includes(filterValue) ||
        unit.itemClsNm.toLowerCase().includes(filterValue)
    );
  }
  getCodes(){
    this.service.getCodeRecords().subscribe((res)=>{
      res=res.results
      console.log(res.find((obj:any)=>obj.cdCls=='04').dtlList);
      this.item_types=res.find((obj:any)=>obj.cdCls==24).dtlList
      this.taxes=res.find((obj:any)=>obj.cdCls=='04').dtlList
      this.package_units=res.find((obj:any)=>obj.cdCls=='17').dtlList
      this.quantity_units=res.find((obj:any)=>obj.cdCls=='10').dtlList
      console.log(this.quantity_units)
      this.countres=res.find((obj:any)=>obj.cdCls=='05').dtlList

    })
  }
  addItem(){
  
    this.loading=true
    
    this.service.addItem(this.itemForm.value).subscribe((res)=>{
    this.itemForm.reset();
    this.loading=false;
    this.toastr.success(res.resultMsg,'Success')
    this.ngOnInit();
    },(err)=>{
      this.loading=false;
      this.toastr.error(err.error.resultMsg,'Request Failed')

    })
  }
}
