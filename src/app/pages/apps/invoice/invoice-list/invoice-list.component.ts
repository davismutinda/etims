import { Component, AfterViewInit, ViewChild, OnInit } from '@angular/core';
import { ServiceinvoiceService } from '../serviceinvoice.service';
import { InvoiceList } from '../invoice';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort } from '@angular/material/sort';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { CoreService } from 'src/app/services/core.service';
import { Router } from '@angular/router';
import { FormGroup, FormControl } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { ExcelService } from 'src/app/services/excel.service';
import { faIR } from 'date-fns/locale';

@Component({
  selector: 'app-invoice-list',
  templateUrl: './invoice-list.component.html'
})
export class AppInvoiceListComponent implements OnInit,AfterViewInit {
  loading=false;
  pageSize = 25;
  pageIndex = 0;
  totalItems = 0;
  allComplete: boolean = false;
  invoiceList: MatTableDataSource<[]>;
  displayedColumns: string[] = ['sn','salesDt','bfNm','kraNo','custNm','totAmt','action'];
  @ViewChild(MatSort) sort: MatSort = Object.create(null);
  @ViewChild(MatPaginator) paginator: MatPaginator = Object.create(null);
  searchForm = new FormGroup({
    query:new FormControl<String | null>(''),
    start: new FormControl<Date | null>(null),
    end: new FormControl<Date | null>(null),
  });
  
  constructor(private invoiceService: ServiceinvoiceService,public service:CoreService,public router:Router,public datePipe:DatePipe,public excelService:ExcelService) {
  }
  ngAfterViewInit(): void {
    
  }
  ngOnInit(): void {
    this.getSales();
  }
  getSales(){
    this.service.getSales('').subscribe((res)=>{
      res.results.forEach((element:any) => {
        element.totTaxblAmt=parseFloat(element.totTaxblAmt)
        element.totTaxAmt=parseFloat(element.totTaxAmt)
      });
      this.invoiceList = new MatTableDataSource(res.results);
      this.invoiceList.paginator = this.paginator;
      this.invoiceList.sort = this.sort;
      this.totalItems = res.count; // total number of items for paginator length
    })
  }


onPageChange(event: PageEvent): void {
  this.pageSize = event.pageSize;
  this.pageIndex = event.pageIndex;

  const offset = this.pageIndex * this.pageSize;
  this.loadData(offset, this.pageSize);
}

loadData(offset: number, limit: number): void {
  // this.http.get<any>(`/api/your-endpoint?offset=${offset}&limit=${limit}`).subscribe(res => {
  //   this.dataSource = res.items;
  //   this.totalItems = res.total;
  // });
      let data:any=this.searchForm.value
  if(data.start && data.end){
    this.loading=true;
    data.start=this.datePipe.transform(data.start,'yyyy-MM-dd')
    data.end=this.datePipe.transform(data.end,'yyyy-MM-dd')
    this.service.getSalesReports('search?start='+data.start+'&end='+data.end+`&offset=${offset}&limit=${limit}`).subscribe((res)=>{
      this.loading=false;
      res.results.forEach((element:any) => {
        element.totTaxblAmt=parseFloat(element.totTaxblAmt)
        element.totTaxAmt=parseFloat(element.totTaxAmt)
      });
      this.invoiceList = new MatTableDataSource(res.results);
      this.invoiceList.paginator = this.paginator;
      this.invoiceList.sort = this.sort;
      this.totalItems = res.count;

    })
  }else{
      this.loading=true;
     this.service.getSales(`?offset=${offset}&limit=${limit}`).subscribe((res)=>{
      this.loading=false;
    res.results.forEach((element:any) => {
      element.totTaxblAmt=parseFloat(element.totTaxblAmt)
      element.totTaxAmt=parseFloat(element.totTaxAmt)
    });
    this.invoiceList = new MatTableDataSource(res.results);
    this.invoiceList.paginator = this.paginator;
    this.invoiceList.sort = this.sort;
    this.totalItems = res.count;
  })

  }
  

 
}

  download(){
    console.log(this.invoiceList.data)
    this.excelService.generateExcel(this.invoiceList.data);
  }
 
  someComplete(): any {
  }
  setAll(completed: boolean): void {
    this.allComplete = completed;
  }

  filter(filterValue: string): void {
    this.service.getSales('?search='+filterValue.trim().toLowerCase()).subscribe((res)=>{
      res.results.forEach((element:any) => {
        element.totTaxblAmt=parseFloat(element.totTaxblAmt)
        element.totTaxAmt=parseFloat(element.totTaxAmt)
      });
      this.totalItems = res.count;
      this.invoiceList = new MatTableDataSource(res.results);
      this.invoiceList.paginator = this.paginator;
      this.invoiceList.sort = this.sort;
    })
  }

  detail(row:any){
    this.router.navigate(['/apps/editinvoice/',row.id])
  }

 
  search(){
    this.loading=true
    let data:any=this.searchForm.value
    data.start=this.datePipe.transform(data.start,'yyyy-MM-dd')
    data.end=this.datePipe.transform(data.end,'yyyy-MM-dd')
    this.service.getSalesReports('search?start='+data.start+'&end='+data.end).subscribe((res)=>{
      this.loading=false;
      res.results.forEach((element:any) => {
        element.totTaxblAmt=parseFloat(element.totTaxblAmt)
        element.totTaxAmt=parseFloat(element.totTaxAmt)
      });
      this.invoiceList = new MatTableDataSource(res.results);
      this.invoiceList.paginator = this.paginator;
      this.invoiceList.sort = this.sort;
      this.totalItems = res.count;
    })

    // this.service.searchTrips(data).subscribe(((res)=>{
    //   this.dataSource=new MatTableDataSource(res.results)
    //   this.dataSource.paginator=this.paginator;
    // }))
  }
}
