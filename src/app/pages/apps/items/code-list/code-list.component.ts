import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { TablerIconsModule } from 'angular-tabler-icons';
import { MaterialModule } from 'src/app/material.module';
import { CoreService } from 'src/app/services/core.service';
import {
  animate,
  state,
  style,
  transition,
  trigger,
} from '@angular/animations';
import { NgxLoadingModule } from 'ngx-loading';

@Component({
  selector: 'app-code-list',
  standalone: true,
  imports: [MaterialModule, FormsModule, ReactiveFormsModule,CommonModule,TablerIconsModule,NgxLoadingModule],

  animations: [
    trigger('detailExpand', [
      state('collapsed,void', style({height: '0px', minHeight: '0'})),
      state('expanded', style({height: '*'})),
      transition('expanded <=> collapsed', animate('225ms cubic-bezier(0.4, 0.0, 0.2, 1)')),
    ]),
  ],
  templateUrl: './code-list.component.html',
  styleUrl: './code-list.component.scss'
})
export class CodeListComponent implements OnInit {
  // displayedColumns: string[] = ['sn','cdCls', 'cdClsNm', 'cdClsDesc', 'useYn','userDfnNm1','userDfnNm2','userDfnNm3'];
  dataSource = new MatTableDataSource([]);
  loading=true;
  columnsToDisplay = ['cdCls', 'cdClsNm', 'cdClsDesc', 'useYn','userDfnNm1','userDfnNm2','userDfnNm3'];
  columnsToDisplayWithExpand = [...this.columnsToDisplay, 'expand'];
  expandedElement:null;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator = Object.create(null);
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
constructor(public service:CoreService){
}
ngOnInit(): void {

  this.service.getCodeList().subscribe((res)=>{
    this.dataSource= new MatTableDataSource(res.data);
    this.dataSource.paginator = this.paginator;
    this.loading=false;
    
  })
}


}
