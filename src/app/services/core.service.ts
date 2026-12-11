import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { AppSettings, defaults } from '../app.config';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

// export const endpoint = 'http://localhost:7200/api/';
// export const endpoint1 = 'http://localhost:7200/api/';
// export const endpoint = 'https://etims.helapay.africa:7000/api/';
export const endpoint = 'https://ushuru.helapay.africa:7000/api/';



// export const endpoint = 'http://84.247.177.193:8400/api/';

@Injectable({
  providedIn: 'root',
})
export class CoreService {
  constructor(private http: HttpClient,public router:Router){
  }
  get notify(): Observable<Record<string, any>> {
    return this.notify$.asObservable();
  }


  private extractData(res:any) {
    const  body = res;
    return body || { };
  }

  login(data:any):Observable<any>{
    return this.http.post(endpoint + 'login/',data).pipe(
      map(this.extractData));
  }

  
  addEmployee(data:any):Observable<any>{
    return this.http.post(endpoint + 'add_employee/',data).pipe(
      map(this.extractData));
  }


  addCustomer(data:any):Observable<any>{
    return this.http.post(endpoint + 'add_customer/',data).pipe(
      map(this.extractData));
  }

  addItem(data:any):Observable<any>{
    return this.http.post(endpoint + 'items/',data).pipe(
      map(this.extractData));
  }

  
  
  getPayments():Observable<any>{
    return this.http.get(endpoint + 'payments_report/').pipe(
      map(this.extractData));
  }


  getSalesReport():Observable<any>{
    return this.http.get(endpoint + 'sales_report/').pipe(
      map(this.extractData));
  }


  
  getTaxReport():Observable<any>{
    return this.http.get(endpoint + 'tax_report/').pipe(
      map(this.extractData));
  }



  selectCustomer(data:any):Observable<any>{
    return this.http.post(endpoint + 'select_customer/',data).pipe(
      map(this.extractData));
  }



  addCompany(data:any):Observable<any>{
    return this.http.post(endpoint + 'company/',data).pipe(
      map(this.extractData));
  }


  getCompany():Observable<any>{
    return this.http.get(endpoint + 'company/details/').pipe(
      map(this.extractData));
  }

  updateCompany(id:any,data:any):Observable<any>{
    return this.http.put(endpoint + 'company/'+id+'/',data).pipe(
      map(this.extractData));
  }



  addBranch(data:any):Observable<any>{
    return this.http.post(endpoint + 'branches/',data).pipe(
      map(this.extractData));
  }

  addInsurance(data:any):Observable<any>{
    return this.http.post(endpoint + 'add_insurance/',data).pipe(
      map(this.extractData));
  }
  updateBranch(data:any):Observable<any>{
    return this.http.put(endpoint + 'branches/'+data.id+'/',data).pipe(
      map(this.extractData));
  }

  addDepartment(data:any):Observable<any>{
    return this.http.post(endpoint + 'department/',data).pipe(
      map(this.extractData));
  }

  addRole(data:any):Observable<any>{
    return this.http.post(endpoint + 'add_branch_user/',data).pipe(
      map(this.extractData));
  }

  updateRole(data:any):Observable<any>{
    return this.http.put(endpoint + 'role/'+data.id+'/',data).pipe(
      map(this.extractData));
  }
  
  getRoles():Observable<any>{
    return this.http.get(endpoint + 'role/').pipe(
      map(this.extractData));
  }
getUsers(text:any){
  return this.http.get(endpoint + 'users/'+text).pipe(
    map(this.extractData));
}

updateUser(text:any,data:any){
  return this.http.get(endpoint + 'users/'+text+'/',data).pipe(
    map(this.extractData));
}
  getPurcahses(data:any):Observable<any>{
    return this.http.post(endpoint + 'purchases/',data).pipe(
      map(this.extractData));
  }


  getItemClassfication():Observable<any>{
    return this.http.get(endpoint + 'item_classfication/').pipe(
      map(this.extractData));
  }
  getItems():Observable<any>{
    return this.http.get(endpoint + 'items/').pipe(
      map(this.extractData));
  }


  getMasterItems():Observable<any>{
    return this.http.get(endpoint + 'items/?branch__bhfId=00').pipe(
      map(this.extractData));
  }
  getCodeList():Observable<any>{
    return this.http.get(endpoint + 'code_list/').pipe(
      map(this.extractData));
  }
  getCodeRecords():Observable<any>{
    return this.http.get(endpoint + 'codes/').pipe(
      map(this.extractData));
  }

  addEmploymentType(data:any):Observable<any>{
    return this.http.post(endpoint + 'employment_type/',data).pipe(
      map(this.extractData));
  }

  getEmploymentTypes():Observable<any>{
    return this.http.get(endpoint + 'employment_type/').pipe(
      map(this.extractData));
  }
  updateEmploymentType(data:any):Observable<any>{
    return this.http.put(endpoint + 'employment_type/'+data.id+'/',data).pipe(
      map(this.extractData));
  }
  getBranchs():Observable<any>{
    return this.http.get(endpoint + 'branch_list/').pipe(
      map(this.extractData));
  }
companyBranchs():Observable<any>{
    return this.http.get(endpoint + 'branches/').pipe(
      map(this.extractData));
  }
  

  getBranchList():Observable<any>{
    return this.http.get(endpoint + 'branches/').pipe(
      map(this.extractData));
  }

  creditNote(data:any):Observable<any>{
    return this.http.post(endpoint + 'credit_note/',data).pipe(
      map(this.extractData));
  }
  getPurchaseList(id:any):Observable<any>{
    return this.http.get(endpoint + 'purchases_list/'+id+'/').pipe(
      map(this.extractData));
  }

  createInvoice(data:any):Observable<any>{
    return this.http.post(endpoint + 'sales/',data).pipe(
      map(this.extractData));
  }
  createPurchase(data:any):Observable<any>{
    return this.http.post(endpoint + 'create_purchase/',data).pipe(
      map(this.extractData));
  }


  purchaseConversion(data:any):Observable<any>{
    return this.http.post(endpoint + 'purchase_conversion/',data).pipe(
      map(this.extractData));
  }
  selectStockItmes(data:any):Observable<any>{
    return this.http.post(endpoint + 'select_stock_items/',data).pipe(
      map(this.extractData));
  }
  

  getImports(data:any):Observable<any>{
    return this.http.post(endpoint + 'imports/',data).pipe(
      map(this.extractData));
  }

  getNotices(data:any):Observable<any>{
    return this.http.post(endpoint + 'notices/',data).pipe(
      map(this.extractData));
  }


  updateImports(data:any):Observable<any>{
    return this.http.post(endpoint + 'update_imports/',data).pipe(
      map(this.extractData));
  }
  saveMasterStock(data:any):Observable<any>{
    return this.http.post(endpoint + 'save_master_stock/',data).pipe(
      map(this.extractData));
  }


  sendStockInformation(data:any):Observable<any>{
    return this.http.post(endpoint + 'stock_information/',data).pipe(
      map(this.extractData));
  }
  transferStock(data:any):Observable<any>{
    return this.http.post(endpoint + 'stock_transfer/',data).pipe(
      map(this.extractData));
  }

  
  getSales(text:any):Observable<any>{
    return this.http.get(endpoint + 'sales/'+text).pipe(
      map(this.extractData));
  }

  getSalesReports(text:any):Observable<any>{
    return this.http.get(endpoint + 'sales/'+text).pipe(
      map(this.extractData));
  }

  
  getSale(id:any):Observable<any>{
    return this.http.get(endpoint + 'sales/'+id+'/').pipe(
      map(this.extractData));
  }

  generateCode():Observable<any>{
    return this.http.get(endpoint + 'generate_codes/').pipe(
      map(this.extractData));
  }
  classfications():Observable<any>{
    return this.http.get(endpoint + 'classfications/?limit=1000').pipe(
      map(this.extractData));
  }
  getBranch(id:any):Observable<any>{
    return this.http.get(endpoint + 'branches/'+id+'/').pipe(
      map(this.extractData));
  }
  
  getCompanies():Observable<any>{
    return this.http.get(endpoint + 'company/').pipe(
      map(this.extractData));
  }

  getSummary():Observable<any>{
    return this.http.get(endpoint + 'summary/').pipe(
      map(this.extractData));
  }
  

  getSummaryReport():Observable<any>{
    return this.http.get(endpoint + 'summary_reports/').pipe(
      map(this.extractData));
  }
  

  getSalesDailyReport():Observable<any>{
    return this.http.get(endpoint + 'sales/reports/').pipe(
      map(this.extractData));
  }
  



  getDepartments():Observable<any>{
    return this.http.get(endpoint + 'department/').pipe(
      map(this.extractData));
  }
  
  private notify$ = new BehaviorSubject<Record<string, any>>({});

  getOptions() {
    return this.options;
  }

  setOptions(options: AppSettings) {
    this.options = Object.assign(defaults, options);
    this.notify$.next(this.options);
  }

  private options = defaults;

  getLanguage() {
    return this.options.language;
  }

  setLanguage(lang: string) {
    this.options.language = lang;
    this.notify$.next({ lang });
  }
}

