import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { TablerIconsModule } from 'angular-tabler-icons';
import { NgxLoadingModule } from 'ngx-loading';
import { MaterialModule } from 'src/app/material.module';
import { CoreService } from 'src/app/services/core.service';

@Component({
  selector: 'app-classfication-list',
  standalone: true,
  imports: [MaterialModule, FormsModule, ReactiveFormsModule,CommonModule,TablerIconsModule,NgxLoadingModule],
  templateUrl: './classfication-list.component.html',
  styleUrl: './classfication-list.component.scss'
})
export class ClassficationListComponent implements OnInit {
  loading=true;
  displayedColumns: string[] = ['sn','itemClsCd', 'itemClsNm', 'itemClsLvl', 'taxTyCd','mjrTgYn','useYn'];
  dataSource = new MatTableDataSource([]);
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator = Object.create(null);
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
constructor(public service:CoreService){
}
ngOnInit(): void {
  this.service.getItemClassfication().subscribe((res)=>{
    this.dataSource= new MatTableDataSource(res.data);
    this.dataSource.paginator = this.paginator;
    this.loading=false
  })
}


}
