// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class ExcelService {

//   constructor() { }
// }


import { Injectable } from '@angular/core';
import { Workbook } from 'exceljs';
import * as fs from 'file-saver';
import { DatePipe } from '@angular/common';
@Injectable({
  providedIn: 'root'
})
export class ExcelService {


  constructor(private datePipe: DatePipe) {

  }

  generateExcel(payload:any) {
    
    const title = 'ETIMS SALES REPORT';
    const header = ["S/No","BRANCH NAME","INVOICE NO","TAXABLE AMT","TAX","TOTAL AMOUNT"," QRCODE"]
    const data:any = [ ];
    payload.forEach((element:any,index:any)=> {
      console.log(index)
      data.push([index+1,element.bfNm,element.sdcId+'/'+element.invcNo,parseFloat(element.totTaxblAmt),parseFloat(element.totTaxAmt),parseFloat(element.totAmt),'https://etims.kra.go.ke/common/link/etims/receipt/indexEtimsReceiptData?Data='+element.tin+''+element.bhfId+''+element.rcptSign])
    });

    //Create workbook and worksheet
    let workbook = new Workbook();
    let worksheet = workbook.addWorksheet('Jobcards');
   
    //Add Row and formatting
    let titleRow = worksheet.addRow([title]);
    titleRow.font = { name: 'Trebuchet MS', family: 4, size: 16, underline: 'double', bold: true }
    worksheet.mergeCells(`A${titleRow.number}:G${titleRow.number}`);
    let subTitleRow = worksheet.addRow(['Date : ' + this.datePipe.transform(new Date(), 'medium')])
    worksheet.mergeCells(`A${subTitleRow.number}:G${subTitleRow.number}`);

    //Blank Row 
    worksheet.addRow([]);

    //Add Header Row
    let headerRow = worksheet.addRow(header);
    
    // Cell Style : Fill and Border
    headerRow.eachCell((cell, number) => {
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FFFFFF00' },
        bgColor: { argb: 'FF0000FF' }
      }
      cell.border = { top: { style: 'thin' }, left: { style: 'thin' }, bottom: { style: 'thin' }, right: { style: 'thin' } }
    })
    // worksheet.addRows(data);


    // Add Data and Conditional Formatting
    data.forEach((d:any) => {
      let row = worksheet.addRow(d);
    }

    );
    worksheet.getColumn(2).width = 20;
    worksheet.getColumn(3).width = 20;
    worksheet.getColumn(4).width = 20;
    worksheet.getColumn(5).width = 20;
    worksheet.getColumn(6).width = 20;
    worksheet.getColumn(7).width =100;
    worksheet.addRow([]);

    let footerRow = worksheet.addRow(['This is system generated excel sheet.']);
    footerRow.getCell(1).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFCCFFE5' }
    };
    footerRow.getCell(1).border = { top: { style: 'thin' }, left: { style: 'thin' }, bottom: { style: 'thin' }, right: { style: 'thin' } }

    //Merge Cells
    worksheet.mergeCells(`A${footerRow.number}:G${footerRow.number}`);
    const today = new Date();
    const day = today.getDate();
    const month = this.datePipe.transform(today, 'MMMM');  // Full month name
    const year = today.getFullYear();
    const ordinalDay = this.getOrdinal(day);

    // Create file name: "Sales Reports on 28th-Month-Year.xlsx"
    const fileName = `Sales Reports on ${ordinalDay}-${month}-${year}.xlsx`;

    //Generate Excel File with given name
    workbook.xlsx.writeBuffer().then((data) => {
      let blob = new Blob([data], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      fs.saveAs(blob, fileName);
    })

  }
  // Helper function to get ordinal suffix
  getOrdinal(n: number): string {
    if (n > 3 && n < 21) return `${n}th`;  // Handles exceptions like 11th, 12th, 13th
    switch (n % 10) {
      case 1: return `${n}st`;
      case 2: return `${n}nd`;
      case 3: return `${n}rd`;
      default: return `${n}th`;
    }
  }
}