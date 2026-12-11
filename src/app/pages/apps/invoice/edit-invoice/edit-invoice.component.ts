import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ServiceinvoiceService } from '../serviceinvoice.service';
import { InvoiceList, order } from '../invoice';
import { UntypedFormGroup, UntypedFormArray, UntypedFormBuilder, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { OkDialogComponent } from './ok-dialog/ok-dialog.component';
import { CoreService } from 'src/app/services/core.service';
import { MatTableDataSource } from '@angular/material/table';

import * as pdfMake from "pdfmake/build/pdfmake";
import * as pdfFonts from 'pdfmake/build/vfs_fonts';
import { HttpClient } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

(<any>pdfMake).vfs = pdfFonts.pdfMake.vfs;


@Component({
  selector: 'app-edit-invoice',
  templateUrl: './edit-invoice.component.html'

})
export class AppEditInvoiceComponent implements OnInit {
  id: any;
  invoice: any = {};
  branchs: any = [];
  addForm: UntypedFormGroup | any;
  subTotal = 0;
  vat = 0;
  grandTotal = 0;
  image: any;
  loading=false;
  displayedColumns: string[] = [
    'name',
    'code',
    'unitPrice',
    'quantity',
    'total',
    'credit_quantity',
    'credit_price'
  ];
  dataSource = new MatTableDataSource<any>([]);
  invoiceForm: UntypedFormGroup;
  payment_method="";
  tax_types = [{ "cd": "A", "cdNm": "A-Exempt", "useYn": "Y", "cdDesc": "A-Exempt", "srtOrd": 1, "userDfnCd1": "0", "userDfnCd2": "A-EX", "userDfnCd3": null }, { "cd": "B", "cdNm": "A-Exempt", "useYn": "Y", "cdDesc": "A-Exempt", "srtOrd": 2, "userDfnCd1": "16", "userDfnCd2": "B-16%", "userDfnCd3": null }, { "cd": "C", "cdNm": "C-Zero Rated", "useYn": "Y", "cdDesc": "C-Zero Rated", "srtOrd": 3, "userDfnCd1": "0", "userDfnCd2": "TAX C", "userDfnCd3": null }, { "cd": "E", "cdNm": "E-VAT 8%", "useYn": "Y", "cdDesc": "E-VAT 8%", "srtOrd": 4, "userDfnCd1": "8", "userDfnCd2": "E-8%", "userDfnCd3": null }, { "cd": "D", "cdNm": "D-Non VAT", "useYn": "Y", "cdDesc": "D-Non VAT", "srtOrd": 5, "userDfnCd1": "0", "userDfnCd2": "TAX D", "userDfnCd3": null }]
  sale_status = [{ "cd": "01", "cdNm": "Wait for Approval", "useYn": "Y", "cdDesc": null, "srtOrd": 1, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "02", "cdNm": "Approved", "useYn": "Y", "cdDesc": null, "srtOrd": 2, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "03", "cdNm": "Cancel Requested", "useYn": "Y", "cdDesc": null, "srtOrd": 3, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "04", "cdNm": "Canceled", "useYn": "Y", "cdDesc": null, "srtOrd": 4, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "05", "cdNm": "Refunded", "useYn": "Y", "cdDesc": null, "srtOrd": 5, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "06", "cdNm": "Transferred", "useYn": "Y", "cdDesc": null, "srtOrd": 6, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }]
  transactions_types = [{ "cd": "C", "cdNm": "Copy", "useYn": "Y", "cdDesc": "Copy", "srtOrd": 1, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "N", "cdNm": "Normal", "useYn": "Y", "cdDesc": "Normal", "srtOrd": 2, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "P", "cdNm": "Proforma", "useYn": "Y", "cdDesc": "Proforma", "srtOrd": 3, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "T", "cdNm": "Training", "useYn": "Y", "cdDesc": "Training", "srtOrd": 4, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }]
  receipts = [{ "cd": "S", "cdNm": "Invoice", "useYn": "Y", "cdDesc": "Invoice", "srtOrd": 10, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "R", "cdNm": "Credit Note", "useYn": "Y", "cdDesc": "Credit Note", "srtOrd": 11, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }]
  payment_types = [{ "cd": "01", "cdNm": "CASH", "useYn": "Y", "cdDesc": "CASH", "srtOrd": 1, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "02", "cdNm": "CREDIT", "useYn": "Y", "cdDesc": "CREDIT", "srtOrd": 2, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "03", "cdNm": "CASH/CREDIT", "useYn": "Y", "cdDesc": "CASH/CREDIT", "srtOrd": 3, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "04", "cdNm": "BANK CHECK", "useYn": "Y", "cdDesc": "BANK CHECK PAYMENT", "srtOrd": 4, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "05", "cdNm": "DEBIT&CREDIT CARD", "useYn": "Y", "cdDesc": "PAYMENT USING CARD", "srtOrd": 5, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "06", "cdNm": "MOBILE MONEY", "useYn": "Y", "cdDesc": "ANY TRANSACTION USING MOBILE MONEY SYSTEM", "srtOrd": 6, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }, { "cd": "07", "cdNm": "OTHER", "useYn": "Y", "cdDesc": "OTHER MEANS OF PAYMENT", "srtOrd": 7, "userDfnCd1": null, "userDfnCd2": null, "userDfnCd3": null }]
  constructor(
    activatedRouter: ActivatedRoute,
    private invoiceService: ServiceinvoiceService,
    private router: Router,
    private fb: UntypedFormBuilder,
    public dialog: MatDialog,
    public activatedRoute: ActivatedRoute,
    public service: CoreService,
    private http: HttpClient,
    public datePipe: DatePipe,
    public toastr:ToastrService
  ) {
    this.id = activatedRouter.snapshot.paramMap.get('id');
    this.subTotal = this.invoice?.totalCost;
    this.vat = this.invoice?.vat;
    this.grandTotal = this.invoice?.grandTotal;
    this.addForm = this.fb.group({
      item: this.fb.array([this.itemControl()]),
    });
    this.fillAddControls();
  }
  ngOnInit(): void {
  
      this.service.getCompany().subscribe((res)=>{
        this.http.get(res.logo, { responseType: 'blob' })
        .subscribe(res => {
          const reader = new FileReader();
          reader.onloadend = () => {
            var base64data = reader.result;
            this.image = base64data
          }
          reader.readAsDataURL(res);
        });
      })
    console.log(this.activatedRoute.snapshot.params['id']);

    this.invoiceForm = this.fb.group({
      bhfId: ['', Validators.required],
      invcNo: [0],
      orgInvcNo: [0],
      custTin: [''],
      custNm: [''],
      salesTyCd: ['', Validators.required],
      rcptTyCd: ['', Validators.required],
      pmtTyCd: ['', Validators.required],
      salesSttsCd: ['', Validators.required],
      cfmDt: [''],
      salesDt: [''],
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
    this.service.getSale(this.activatedRoute.snapshot.params['id']).subscribe((res) => {
      this.invoice = res;
      let method:any=this.payment_types.find((obj:any)=>obj.cd==res.pmtTyCd)
      this.payment_method=method.cdNm
      let items=res.item_list
      items.forEach((element:any) => {
        element['credit_quantity']=element.qty
        element['credit_amount']=parseInt(element.qty) * parseInt(element.prc)
      });
      this.dataSource = new MatTableDataSource(items)
      this.invoiceForm.patchValue(res);

    })
    this.getBranch();
  }

  itemControl(): UntypedFormGroup {
    return this.fb.group({
      itemName: ['', Validators.required],
      itemCost: ['', Validators.required],
      itemSold: ['', Validators.required],
      itemTotal: ['0'],
    });
  }

  fillAddControls(): void {
    this.addForm.setControl('item', this.setItem(this.invoice?.orders));
  }

  setItem(order: any): UntypedFormArray {
    const fa = new UntypedFormArray([]);
    order?.forEach((s: any) => {
      fa.push(
        this.fb.group({
          itemName: s.itemName,
          itemCost: s.unitPrice,
          itemSold: s.units,
          itemTotal: s.unitTotalPrice,
        }),
      );
    });
    return fa;
  }

  btnAddItemClick(): void {
    (<UntypedFormArray>this.addForm.get('item')).push(this.itemControl());
  }

  btnRemoveClick(i: number): void {
    let totalCostOfItem =
      this.addForm.get('item')?.value[i].itemCost * this.addForm.get('item')?.value[i].itemSold;
    this.subTotal = this.subTotal - totalCostOfItem;
    this.vat = this.subTotal / 10;
    this.grandTotal = this.subTotal + this.vat;
    (<UntypedFormArray>this.addForm.get('item')).removeAt(i);
  }

  //////////////////////////////////////////////////////////////////////////////

  itemsChanged(): void {
    let total: number = 0;
    for (let t = 0; t < (<UntypedFormArray>this.addForm.get('item')).length; t++) {
      if (
        this.addForm.get('item')?.value[t].itemCost != '' &&
        this.addForm.get('item')?.value[t].itemSold
      ) {
        total =
          this.addForm.get('item')?.value[t].itemCost *
          this.addForm.get('item')?.value[t].itemSold +
          total;
      }
    }
    this.subTotal = total;
    this.vat = this.subTotal / 10;
    this.grandTotal = this.subTotal + this.vat;
  }

  saveDetail(): void {
    this.invoice.grandTotal = this.grandTotal;
    this.invoice.totalCost = this.subTotal;
    this.invoice.vat = this.vat;
    this.invoice.orders = [];
    for (let t = 0; t < (<UntypedFormArray>this.addForm.get('item')).length; t++) {
      const o: order = new order();
      o.itemName = this.addForm.get('item')?.value[t].itemName;
      o.unitPrice = this.addForm.get('item')?.value[t].itemCost;
      o.units = this.addForm.get('item')?.value[t].itemSold;
      o.unitTotalPrice = o.units * o.unitPrice;
      this.invoice.orders.push(o);
    }

    this.dialog.open(OkDialogComponent);
    this.invoiceService.updateInvoice(this.invoice?.id, this.invoice);
    this.router.navigate(['/apps/invoice']);
  }
  ngSubmit() {

  }


  getBranch() {
    this.service.getBranchList().subscribe((res) => {
      this.branchs = res.results
    })

  }

  
  generateCredit() {
    let branchObj=this.branchs.find((obj:any)=>obj.bhfId == this.invoice.bhfId);
    let docDefinition: any = {
      footer: {
        columns: [
          { text: 'THANK YOU FOR YOUR BUSSINESS', fontSize: 10, bold: true, alignment: 'center' }
        ]
      },
      opacity: 0.0,
      content: [
        {
          columns: [
            {
              image: this.image,
              width:130,
              height:40,
              alignment: 'right'
            },

          ]

        },
        {
          text: '',
          style: 'break'
        },
        {
          text: '',
          style: 'break'
        },
        

        {
          columns: [
            [
              {
                text: this.invoice.rcptTyCd =="R" ?"CREDIT NOTE:":"Invoice:",
                alignment: 'left',
                fontSize: 12,
                bold: true,
              },
              
              { text:this.invoice.rcptTyCd =="R" ?"CREDIT NOTE NO:"+ this.invoice.invcNo:"INVOICE NO:" + this.invoice.invcNo, fontSize: 9, bold: true, alignment: 'left' },
              { text:this.invoice.rcptTyCd =="R" ?"CREDIT NOTE DATE:"+this.invoice.salesDt:"INVOICE DATE:" +this.invoice.salesDt, fontSize: 9, bold: true, alignment: 'left' }
            ],

            [
            
              
              { text:'ORIGINAL INVOICE:',fontSize: 12, bold: true, alignment: 'left' },
              { text:this.invoice.sdcId+'/'+this.invoice.orgInvcNo, fontSize: 12, bold: true, alignment: 'left' },
              { text:"Invoice Date:" +this.invoice.salesDt, fontSize: 10, bold: true, alignment: 'left' },
              {
                text: "CREDIT NOTE IS APPROVED ONLY FOR ORIGINAL SALES RECEIPT",
                alignment: 'left',
                fontSize:5,
                bold: true,
              }
            ],

          ]
        },

        {
          text: '',
          style: 'break'
        },

        {
          columns: [
            [
              {
                text: "BILLING FROM",
                alignment: 'left',
                fontSize: 13,
                bold: true,
              },
              {
                columns: [

                  {
                    text: `${branchObj.mgrNm}\n${branchObj.dstrtNm.toUpperCase()}\nTEL NO :${branchObj.mgrTelNo}\nEmail:${branchObj.mgrEmail}\n`+'PIN:'+this.invoice.tin,
                    fontSize:9,
                    alignment: "left"
                  },
                ],

              },

            

            ],
            [
              {
                text: "BILLING TO",
                alignment: 'left',
                fontSize: 13,
                bold: true,
              },

              {
                columns: [
                  {
                    text: 'NAME: '+this.invoice.custNm.toUpperCase(),
                    fontSize: 10,
                    alignment: "left"
                  }
                ],

              },

              {
                columns: [
                  {

                    text: 'PIN: '+this.invoice.custTin,
                    fontSize: 11,
                    alignment: "left"
                  }
                ],

              },

            ]

          ],
        },
     
   
        {
          text: '',
          style: 'break'
        },

       
       
        {
          text: '',
          style: 'break'
        },


        {
          table: {
            headerRows: 1,
            widths: ['*', '*', 'auto', 'auto', 'auto', 'auto', 'auto', 'auto'],
            width: 100,
            body: [
              [{ text: 'Item Cd', alignment: 'left', bold: true }, { text: 'Desc', alignment: 'left', bold: true }, { text: 'Qty', alignment: 'left', bold: true }, { text: 'Price', alignment: 'left', bold: true }, { text: 'Tax Rate', alignment: 'left', bold: true }, { text: 'Taxable Amt', alignment: 'left', bold: true }, { text: 'Tax', alignment: 'left', bold: true }, { text: 'Amount', alignment: 'left', bold: true }],

              ...this.invoice.item_list.map((p: any) => ([{ text: p.itemCd, alignment: 'left' }, { text: p.itemNm, alignment: 'left' }, { text: '-'+p.qty, alignment: 'left' }, { text:'-'+p.prc, alignment: 'left' }, { text: p.taxTyCd, alignment: 'left' }, { text: '-'+(p.taxblAmt).toLocaleString('en-us', { minimumFractionDigits: 2 }), alignment: 'left' }, { text: '-'+(p.taxAmt).toLocaleString('en-us', { minimumFractionDigits: 2 }), alignment: 'left' }, { text: '-'+p.totAmt, alignment: 'left' }])),
            ],

            style: 'table'
          },


        },
        {
          text: '',
          style: 'break'
        },

        {

          columns:[
           
            {
             text:"",
             width: '45%',
            },
            {
              width: '55%',
              alignment: 'center',
              table: {
                headerRows: 1,
                widths: [ '*','*'],
                body: [
                  ['Total Value','-'+(this.invoice.totAmt).toLocaleString('en-us', { minimumFractionDigits: 2 })],
                  ['Mode of Payment',this.payment_method],
                ]
              }
            }
          ]

        },

        {
          text: '',
          style: 'break'
        },

        {
          columns:[
           
            {
              qr: `${'https://etims.kra.go.ke/common/link/etims/receipt/indexEtimsReceiptData?Data='+this.invoice.tin+''+this.invoice.bhfId+''+this.invoice.rcptSign}`, fit: '123',
              alignment: 'left',

              width: '45%',
            },
            {
              width: '55%',
              alignment: 'center',
              table: {
                headerRows: 1,
                widths: [ 'auto','auto', 'auto','*'],
                body: [
                  [ 'Tax (%)', 'Taxable Amt', 'Tax Amt','Total'],
                  ['A',this.invoice.taxblAmtA,this.invoice.taxAmtA,parseFloat(this.invoice.taxblAmtA) + parseFloat(this.invoice.taxAmtA) > 0 ? + (parseFloat(this.invoice.taxblAmtA) + parseFloat(this.invoice.taxAmtA)): 0.00],
                  ['B','-'+this.invoice.taxblAmtB,'-'+this.invoice.taxAmtB,parseFloat(this.invoice.taxblAmtB) + parseFloat(this.invoice.taxAmtB) > 0.0 ? '-'+ (parseFloat(this.invoice.taxblAmtB) + parseFloat(this.invoice.taxAmtB)): 0.00 ],
                  ['C',this.invoice.taxblAmtC,this.invoice.taxAmtC,parseFloat(this.invoice.taxblAmtC)+ parseFloat(this.invoice.taxAmtC) > 0 ? '-'+ (parseFloat(this.invoice.taxblAmtC) + parseFloat(this.invoice.taxAmtC)): 0.00 ],
                  ['D',this.invoice.taxblAmtD,this.invoice.taxAmtD,parseFloat(this.invoice.taxblAmtD) + parseFloat(this.invoice.taxAmtD) > 0 ? '-'+ (parseFloat(this.invoice.taxblAmtD) + parseFloat(this.invoice.taxAmtD)): 0.00 ],
                  ['E',this.invoice.taxblAmtE,this.invoice.taxAmtE,parseFloat(this.invoice.taxblAmtE) + parseFloat(this.invoice.taxAmtE) > 0 ? '-'+ (parseFloat(this.invoice.taxblAmtE) + parseFloat(this.invoice.taxAmtE)): 0.00 ]
                ]
              }
            }
          ]
        },

        {
          text: '',
          style: 'break'
        },

        {
          columns: [
            [
              {
              text: 'SCU INFORMATION',
              fontSize: 12,
              alignment: "left",
              decoration:'underline',
              decorationStyle:"double",
            },
            
            {
              text: 'SCU Date: '+this.datePipe.transform(this.invoice.cfmDt, 'dd/MM/y HH:mm:ss'),
              fontSize: 10,
              underline:true,
              alignment: "left"
            },
            {
              text: 'SCU ID: '+this.invoice.sdcId,
              fontSize: 10,
              underline:true,
              alignment: "left"
            },
            {
              text: 'CU Invoice No: '+this.invoice.sdcId+'/'+this.invoice.invcNo,
              fontSize: 10,
              underline:true,
              alignment: "left"
            },
            {
              text: 'Internal Data: '+ this.separateAndAddDash(this.invoice.intrlData),
              fontSize: 10,
              underline:true,
              alignment: "left"
            },
            {
              text: 'Signature: '+this.separateAndAddDash(this.invoice.rcptSign),
              fontSize: 10,
              underline:true,
              alignment: "left"
            }
            ],
    
          ]
        },


        {
          text: '',
          margin: [0, 0, 0, 15]
        },
        {
          text: '',
          margin: [0, 0, 0, 15]
        },




        {
          text: '',
          margin: [0, 0, 0, 15]
        },

        {

        }


      ],
      styles: {
        sectionHeader: {
          bold: true,
          decoration: 'underline',
          fontSize: 14,
          margin: [0, 15, 0, 15]
        },
        break: {
          margin: [0, 5, 0, 5]
        },
        header: {
          bold: true,
          fontSize: 14,
          decoration: 'underline',
          margin: [0, 15, 0, 15]
        },
        name: {
          bold: true,
          fontSize: 10,
          margin: [0, 15, 0, 15]
        },
        table: {
          fontSize: 40,

        }
      },

    };
    pdfMake.createPdf(docDefinition).download();
    // pdfMake.createPdf(docDefinition).open();

    // if(action==='download'){
    //   pdfMake.createPdf(docDefinition).download();
    // }else if(action === 'print'){
    //   pdfMake.createPdf(docDefinition).print();      
    // }else{
    //   pdfMake.createPdf(docDefinition).open();      
    // }

  }

  generatePDF() {
    console.log('eeee',this.branchs.find((obj:any)=>obj.bhfId == this.invoice.bhfId))
    let branchObj=this.branchs.find((obj:any)=>obj.bhfId == this.invoice.bhfId);

    let docDefinition: any = {
      footer: {
        columns: [
          { text: 'THANK YOU FOR YOUR BUSSINESS', fontSize: 10, bold: true, alignment: 'center' }
        ]
      },
      opacity: 0.0,
      content: [
        {
          columns: [
            {
              image: this.image,
              width:180,
              height: 70,
              alignment: 'right'
            }
          ]

        },
        {
          text: '',
          style: 'break'
        },
        {
          text: '',
          style: 'break'
        },
        

        {
          columns: [
            [
              {
                text: this.invoice.rcptTyCd =="R" ?"CREDIT NOTE:":"INVOICE:",
                alignment: 'left',
                fontSize: 24,
                bold: true,
              },
              
              { text:this.invoice.rcptTyCd =="R" ?"CREDIT NOTE NO:"+ this.invoice.invcNo:"INVOICE NO:" + this.invoice.invcNo, fontSize: 10, bold: true, alignment: 'left' },
              { text:this.invoice.rcptTyCd =="R" ?"CREDIT NOTE DATE:"+this.invoice.salesDt:"INVOICE DATE:" +this.invoice.salesDt, fontSize: 10, bold: true, alignment: 'left' }
            ],

          ]
        },

        {
          text: '',
          style: 'break'
        },

        {
          columns: [
            [
              {
                text: "BILLING FROM",
                alignment: 'left',
                fontSize: 13,
                bold: true,
              },
              {
                columns: [

                  {
                    text: `${branchObj.mgrNm}\n${branchObj.dstrtNm.toUpperCase()}\nTEL NO :${branchObj.mgrTelNo}\nEmail:${branchObj.mgrEmail}\n`+'PIN:'+this.invoice.tin,
                    fontSize: 10,
                    alignment: "left"
                  },
                ],

              },

            

            ],
            [
              {
                text: "BILLING TO",
                alignment: 'left',
                fontSize: 10,
                bold: true,
              },

              {
                columns: [
                  {
                    text: 'NAME: '+this.invoice.custNm.toUpperCase(),
                    fontSize: 12,
                    alignment: "left"
                  }
                ],

              },

              {
                columns: [
                  {

                    text: 'PIN: '+this.invoice.custTin,
                    fontSize: 11,
                    alignment: "left"
                  }
                ],

              },

            ]

          ],
        },
     
   
        {
          text: '',
          style: 'break'
        },

       
       
        {
          text: '',
          style: 'break'
        },


        {
          table: {
            headerRows: 1,
            widths: ['*', '*', 'auto', 'auto', 'auto', 'auto', 'auto', 'auto'],
            width: 100,
            body: [
              [{ text: 'Item Cd', alignment: 'left', bold: true }, { text: 'Desc', alignment: 'left', bold: true }, { text: 'Qty', alignment: 'left', bold: true }, { text: 'Price', alignment: 'left', bold: true }, { text: 'Tax Rate', alignment: 'left', bold: true }, { text: 'Taxable Amt', alignment: 'left', bold: true }, { text: 'Tax', alignment: 'left', bold: true }, { text: 'Amount', alignment: 'left', bold: true }],

              ...this.invoice.item_list.map((p: any) => ([{ text: p.itemCd, alignment: 'left' }, { text: p.itemNm, alignment: 'left' }, { text: p.qty, alignment: 'left' }, { text: p.prc, alignment: 'left' }, { text: p.taxTyCd, alignment: 'left' }, { text: (p.taxblAmt).toLocaleString('en-us', { minimumFractionDigits: 2 }), alignment: 'left' }, { text: (p.taxAmt).toLocaleString('en-us', { minimumFractionDigits: 2 }), alignment: 'left' }, { text: p.totAmt, alignment: 'left' }])),
            ],

            style: 'table'
          },


        },
        {
          text: '',
          style: 'break'
        },
        {

          columns:[
           
            {
             text:"",
             width: '45%',
            },
            {
              width: '55%',
              alignment: 'center',
              table: {
                headerRows: 1,
                widths: [ '*','*'],
                body: [
                  ['Total Value',(this.invoice.totAmt).toLocaleString('en-us', { minimumFractionDigits: 2 })],
                  ['Mode of Payment',this.payment_method],
                ]
              }
            }
          ]

        },

        {
          text: '',
          style: 'break'
        },

        {
          columns:[
           
            {
              qr: `${'https://etims.kra.go.ke/common/link/etims/receipt/indexEtimsReceiptData?Data='+this.invoice.tin+''+this.invoice.bhfId+''+this.invoice.rcptSign}`, fit: '123',
              alignment: 'left',

              width: '45%',
            },
            {
              width: '55%',
              alignment: 'center',
              table: {
                headerRows: 1,
                widths: [ 'auto','auto', 'auto','*'],
                body: [
                  [ 'Tax (%)', 'Taxable Amt', 'Tax Amt','Total'],
                  ['A',this.invoice.taxblAmtA,this.invoice.taxAmtA,parseFloat(this.invoice.taxblAmtA) + parseFloat(this.invoice.taxAmtA)],
                  ['B',this.invoice.taxblAmtB,this.invoice.taxAmtB,parseFloat(this.invoice.taxblAmtB) + parseFloat(this.invoice.taxAmtB)],
                  ['C',this.invoice.taxblAmtC,this.invoice.taxAmtC,parseFloat(this.invoice.taxblAmtC)+ parseFloat(this.invoice.taxAmtC)],
                  ['D',this.invoice.taxblAmtD,this.invoice.taxAmtD,parseFloat(this.invoice.taxblAmtD) + parseFloat(this.invoice.taxAmtD)],
                  ['E',this.invoice.taxblAmtE,this.invoice.taxAmtE,parseFloat(this.invoice.taxblAmtE) + parseFloat(this.invoice.taxAmtE)]
                ]
              }
            }
          ]
        },

        {
          text: '',
          style: 'break'
        },

        {
          columns: [
            [
              {
              text: 'SCU INFORMATION',
              fontSize: 12,
              alignment: "left",
              decoration:'underline',
              decorationStyle:"double",
            },
            
            {
              text: 'SCU Date: '+this.datePipe.transform(this.invoice.cfmDt, 'dd/MM/y HH:mm:ss'),
              fontSize: 10,
              underline:true,
              alignment: "left"
            },
            {
              text: 'SCU ID: '+this.invoice.sdcId,
              fontSize: 10,
              underline:true,
              alignment: "left"
            },
            {
              text: 'CU Invoice No: '+this.invoice.sdcId+'/'+this.invoice.invcNo,
              fontSize: 10,
              underline:true,
              alignment: "left"
            },
            {
              text: 'Internal Data: '+ this.separateAndAddDash(this.invoice.intrlData),
              fontSize: 10,
              underline:true,
              alignment: "left"
            },
            {
              text: 'Signature: '+this.separateAndAddDash(this.invoice.rcptSign),
              fontSize: 10,
              underline:true,
              alignment: "left"
            }
            ],
    
          ]
        },


        {
          text: '',
          margin: [0, 0, 0, 15]
        },
        {
          text: '',
          margin: [0, 0, 0, 15]
        },




        {
          text: '',
          margin: [0, 0, 0, 15]
        },

        {

        }


      ],
      styles: {
        sectionHeader: {
          bold: true,
          decoration: 'underline',
          fontSize: 14,
          margin: [0, 15, 0, 15]
        },
        break: {
          margin: [0, 5, 0, 5]
        },
        header: {
          bold: true,
          fontSize: 14,
          decoration: 'underline',
          margin: [0, 15, 0, 15]
        },
        name: {
          bold: true,
          fontSize: 10,
          margin: [0, 15, 0, 15]
        },
        table: {
          fontSize: 40,

        }
      },

    };
    pdfMake.createPdf(docDefinition).download();
    // pdfMake.createPdf(docDefinition).open();

    // if(action==='download'){
    //   pdfMake.createPdf(docDefinition).download();
    // }else if(action === 'print'){
    //   pdfMake.createPdf(docDefinition).print();      
    // }else{
    //   pdfMake.createPdf(docDefinition).open();      
    // }

  }
  onSubmit(){
    let items=this.dataSource.data.filter((obj)=>obj.credit_quantity > obj.qty)
    if (items.length > 0){
      this.toastr.info('You cannot credit more than the item quantity','Info')
      return
    }
    let itemsone=this.dataSource.data.filter((obj)=>obj.credit_amount > obj.totAmt)
    if (itemsone.length > 0){
      this.toastr.info('You cannot credit more than item total','Info')
      return
    }

    items=this.dataSource.data.filter((obj)=>obj.credit_quantity <= obj.qty && obj.credit_amount !=undefined)
    console.log('items',items)
    if (items.length == 0 ){
      this.toastr.info('You cannot credit 0 quantity','Info')
      return
    }
    let data=this.invoiceForm.value
    data.rcptTyCd='R'
    data.orgInvcNo=data.invcNo
    data.itemList=items
    this.loading=true
    this.service.creditNote(data).subscribe((res)=>{
      this.toastr.success('Successfully Credited','Success');
      this.loading=false

    },(err)=>{
      this.loading=false
    })
  }

  separateAndAddDash(input: string): string {
    let result = '';
    for (let i = 0; i < input.length; i++) {
        if (i > 0 && i % 4 === 0) {
            result += '-';
        }
        result += input[i];
    }
    console.log(result)
    return result;
}

}
