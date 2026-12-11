import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MaterialModule } from 'src/app/material.module';
import { MatTableDataSource } from '@angular/material/table';
import { TablerIconsModule } from 'angular-tabler-icons';
import { CoreService } from 'src/app/services/core.service';
import { MatPaginator } from '@angular/material/paginator';
import { Router } from '@angular/router';
import { NgxLoadingModule } from 'ngx-loading';


export interface BranchData {
  id: string;
  name: string;
  phone: string;
  email: string;
  status: string;
}

const ELEMENT_DATA: BranchData[] = [
  {
    id: "e",
    name: 'Sunil Joshi',
    phone: 'Web Designer',
    email: 'Elite Admin',
    status: 'Active',
  },
 
];

@Component({
  selector: 'app-branchs',
  standalone: true,
  imports: [MaterialModule, CommonModule,TablerIconsModule,NgxLoadingModule],
  templateUrl: './branchs.component.html',
  styleUrl: './branchs.component.scss'
})
export class BranchsComponent implements OnInit {
  displayedColumns: string[] = ['sn','name','prvncNm','dstrtNm','tin', 'phone', 'email','mgrNm'];
  dataSource = new MatTableDataSource([]);
  loading=true;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator = Object.create(null);
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
  constructor(public service:CoreService,public router:Router) {}

  ngOnInit(): void {
    this.getBranch();
  }
  getBranch(){
    this.service.getBranchs().subscribe((res)=>{
      this.dataSource= new MatTableDataSource(res.data);
      this.dataSource.paginator = this.paginator;
      this.loading=false;
    },()=>{
      this.loading=false;
    })
  }
  
  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }
  details(row:any){
    this.router.navigate(['/apps/branch/detail/',row.id])
  }

}
