
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { TablerIconsModule } from 'angular-tabler-icons';
import { NgxLoadingModule } from 'ngx-loading';
import { ToastrService } from 'ngx-toastr';
import { MaterialModule } from 'src/app/material.module';
import { CoreService } from 'src/app/services/core.service';

@Component({
  selector: 'app-master-stock',
  standalone: true,
  imports: [MaterialModule, FormsModule, ReactiveFormsModule,CommonModule,TablerIconsModule,NgxLoadingModule],
  templateUrl: './master-stock.component.html',
  styleUrl: './master-stock.component.scss'
})
export class MasterStockComponent {
  form: FormGroup;
  branchs:any=[];
  loading=false;
  items=[];
  user:any={};
  filteredItems:any=[];
  constructor(private fb: FormBuilder,public service:CoreService,public toastr:ToastrService) { }

  ngOnInit(): void {
    const userData:any= localStorage.getItem('user');
    if (userData !== null) {
      const user = JSON.parse(userData);
      this.user = user;
  } else {
      console.error('User data not found in localStorage');
  }
    this.form = this.fb.group({
      bhfId: ['', Validators.required],
      itemCd:['', Validators.required],
      rsdQty:['', Validators.required],
      regrId:[this.user.first_name, Validators.required],
      regrNm:[this.user.first_name, Validators.required],
      modrNm:[this.user.first_name, Validators.required],
      modrId:[this.user.first_name, Validators.required],
      
    });
    this.getCompanies();
    this.getItems();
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
    
    
  }
  
  getCompanies(){
    this.loading=true
    this.service.getBranchs().subscribe((res)=>{
      this.branchs=res.data
      this.loading=false
    })
  }
  getItems(){
    this.service.getItems().subscribe((res)=>{
      this.items=res;
    })
  }

  onSubmit() {
    if (this.form.valid) {
      this.loading=true
      console.log(this.form.value)
      this.service.saveMasterStock(this.form.value).subscribe((res)=>{
        console.log(res);
        this.loading=false;
        this.toastr.success(res.resultMsg,'Success')
      },(err)=>{
        this.loading=false;
      })
    }
  }
}
