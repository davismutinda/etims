import { Component, OnInit, ViewChild } from '@angular/core';

// components
import { AppWelcomeCardComponent } from '../../../components/dashboard2/welcome-card/welcome-card.component';
import { AppPaymentsComponent } from '../../../components/dashboard2/payments/payments.component';
import { AppProductsComponent } from '../../../components/dashboard2/products/products.component';
import { AppRevenueUpdatesTwoComponent } from '../../../components/dashboard2/revenue-updates/revenue-updates.component';
import { AppSalesOverviewComponent } from '../../../components/dashboard2/sales-overview/sales-overview.component';
import { AppTotalEarningsComponent } from '../../../components/dashboard2/total-earnings/total-earnings.component';
import { AppSalesProfitComponent } from '../../../components/dashboard2/sales-profit/sales-profit.component';
import { AppMonthlyEarningsTwoComponent } from '../../../components/dashboard2/monthly-earnings/monthly-earnings.component';
import { AppYearlySalesComponent } from '../../../components/dashboard2/yearly-sales/yearly-sales.component';
import { AppPaymentGatewaysComponent } from '../../../components/dashboard2/payment-gateways/payment-gateways.component';
import { AppRecentTransactionsComponent } from '../../../components/dashboard2/recent-transactions/recent-transactions.component';
import { AppProductPerformanceComponent } from '../../../components/dashboard2/product-performance/product-performance.component';
import { MaterialModule } from 'src/app/material.module';
import { RouterModule } from '@angular/router';
import { TablerIconsModule } from 'angular-tabler-icons';

import {
  ApexChart,
  ChartComponent,
  ApexDataLabels,
  ApexLegend,
  ApexTooltip,
  ApexAxisChartSeries,
  ApexPlotOptions,
  ApexStroke,
  NgApexchartsModule,
  ApexGrid,
  ApexXAxis,
  ApexYAxis,
  ApexTitleSubtitle,
} from 'ng-apexcharts';
import { CoreService } from 'src/app/services/core.service';
import { CommonModule } from '@angular/common';

export interface salesoverviewChart {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  tooltip: ApexTooltip;
  legend: ApexLegend;
  stroke: ApexStroke;
}
export interface yearlysaleChart {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  tooltip: ApexTooltip;
  legend: ApexLegend;
  grid: ApexGrid;
  xaxis: ApexXAxis;
  yaxis: ApexYAxis;
}




export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  title: ApexTitleSubtitle;
};


@Component({
  selector: 'app-dashboard2',
  standalone: true,
  imports: [
    AppWelcomeCardComponent,
    AppPaymentsComponent,
    AppProductsComponent,
    AppRevenueUpdatesTwoComponent,
    AppSalesOverviewComponent,
    AppTotalEarningsComponent,
    AppSalesProfitComponent,
    AppMonthlyEarningsTwoComponent,
    AppYearlySalesComponent,
    AppPaymentGatewaysComponent,
    AppRecentTransactionsComponent,
    AppProductPerformanceComponent,
    MaterialModule,
    CommonModule,
    RouterModule,
     NgApexchartsModule,
     TablerIconsModule
  ],
  templateUrl: './dashboard2.component.html',
})
export class AppDashboard2Component  implements OnInit{
  public chartOptions:any={};
  public salesOptions:any={};
  @ViewChild('chart') chart: ChartComponent = Object.create(null);
  public salesoverviewChart!: Partial<salesoverviewChart> | any;
  data:any={}
  total=0;
  public yearlysaleChart: Partial<yearlysaleChart> | any={};
  public taxChart: Partial<yearlysaleChart> | any={};

  topcards:any=[]

  constructor(public service:CoreService) {

    this.salesoverviewChart = {
      series: [0,0],

      chart: {
        type: 'donut',
        fontFamily: "'Plus Jakarta Sans', sans-serif;",

        toolbar: {
          show: false,
        },
        height: 200,
      },
      labels: ['Sales', 'Credits'],
      colors: ['#5D87FF', '#ECF2FF'],
      plotOptions: {
        pie: {
          donut: {
            size: '89%',
            background: 'transparent',

            labels: {
              show: true,
              name: {
                show: true,
                offsetY: 7,
              },
              value: {
                show: false,
              },
              total: {
                show: true,
                color: '#2A3547',
                fontSize: '20px',
                fontWeight: '600',
                label: '$500,458',
              },
            },
          },
        },
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        show: false,
      },
      legend: {
        show: false,
      },
      tooltip: {
        theme: 'dark',
        fillSeriesColor: false,
      },
    };
  }
  ngOnInit(): void {
    this.service.getSalesDailyReport().subscribe((res)=>{
      const days = res.map((item:any)=> item.day);  // Use ordinal day format (e.g., 21st, 22nd)
      const sales = res.map((item:any) => item.total_sales); 
      const count = res.map((item:any) => item.sales_count);   



      this.chartOptions = {
        series: [
          {
            name: 'Total Sales',
            data: sales
          }
        ],
        chart: {
          type: 'area',
          height: 280,
          toolbar: {
            show: false  // Disable the toolbar (removes download options)
          },
          fontFamily: 'regular !important'  // Set font-family globally for the chart
        },
        dataLabels: {
          enabled: false  // Disable data labels (removes values from top of the line)
        },
      
        xaxis: {
          categories: days,
          title: {
            text: 'Date'
          }
        },
        fill: {
          type: 'gradient',
          gradient: {
            shadeIntensity: 1,
            opacityFrom: 0.5,
            opacityTo: 0.2,
            stops: [0, 90, 100]
          }
        }
      };


      this.salesOptions = {
        series: [
          {
            name: 'Total Sales Count',
            data: count
          }
        ],
        chart: {
          type: 'area',
          height: 280,
          toolbar: {
            show: false  // Disable the toolbar (removes download options)
          },
          fontFamily: 'regular !important'  // Set font-family globally for the chart

        },
        dataLabels: {
          enabled: false  // Disable data labels (removes values from top of the line)
        },
      
        xaxis: {
          categories: days,
          title: {
            text: 'Date'
          }
        },
        fill: {
          type: 'gradient',
          gradient: {
            shadeIntensity: 1,
            opacityFrom: 0.5,
            opacityTo: 0.2,
            stops: [0, 90, 100]
          }
        }
      };
    

    })


    this.service.getSummaryReport().subscribe((res)=>{
  
  this.topcards=[
   
    {
      id: 1,
      color: 'primary',
      img: '/assets/images/svgs/icon-user-male.svg',
      title: 'Customers',
      link:'/apps/customers/list',
      subtitle:res.customers,
      params:{}
    },
  
    
    {
      id: 2,
      color: 'warning',
      img: '/assets/images/svgs/icon-briefcase.svg',
      title: 'Products',
      link:'/apps/items/list',
      subtitle:res.items,
      params:{}
    },
    
  
    {
      id: 5,
      color: 'success',
      img: 'assets/images/svgs/icon-dd-invoice.svg',
      title: 'Sales',
      link:'/apps/payments/wallet',
      subtitle:Number(res.sales).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      params:{}
    },
   
    {
      id: 7,
      color: 'accent',
      img: 'assets/images/svgs/icon-connect.svg',
      title: 'Purchases',
      link:'/apps/purchase/list',
      subtitle:res.purchases,
       params:{}
    },
    
   
  ]

    })
    this.service.getSummary().subscribe((res)=>{
      this.data=res;
      this.salesoverviewChart={
        series: [res.S,res.R],
  
        chart: {
          type: 'donut',
          fontFamily: "'Plus Jakarta Sans', sans-serif;",
  
          toolbar: {
            show: false,
          },
          height: 170,
        },
        labels: ['Sales', 'Credits'],
        colors: ['#5D87FF', '#ECF2FF'],
        plotOptions: {
          pie: {
            donut: {
              size: '89%',
              background: 'transparent',
  
              labels: {
                show: true,
                name: {
                  show: true,
                  offsetY: 7,
                },
                value: {
                  show: false,
                },
                total: {
                  show: true,
                  color: '#2A3547',
                  fontSize: '20px',
                  fontWeight: '600',
                  label: 'Ksh '+res.S,
                },
              },
            },
          },
        },
        dataLabels: {
          enabled: false,
        },
        stroke: {
          show: false,
        },
        legend: {
          show: false,
        },
        tooltip: {
          theme: 'dark',
          fillSeriesColor: false,
        },
      };
    })

    this.service.getSalesReport().subscribe((res)=>{
      this.total=res.total
      this.yearlysaleChart = {
        series: [
          {
            name: 'Kes',
            data: res.data,
          }
        ],
  
        chart: {
          type: 'bar',
          fontFamily: "'Plus Jakarta Sans', sans-serif;",
          foreColor: '#adb0bb',
          toolbar: {
            show: false,
          },
          height: 250,
        },
        colors: [
          // '#ECF2FF',
          // '#ECF2FF',
          // '#ECF2FF',
          // '#ECF2FF',
          // '#ECF2FF',
          // '#5D87FF',
        ],
        plotOptions: {
          bar: {
            borderRadius: 4,
            columnWidth: '45%',
            distributed: true,
            endingShape: 'rounded',
          },
        },
        dataLabels: {
          enabled: false,
        },
        legend: {
          show: false,
        },
        grid: {
          yaxis: {
            lines: {
              show: false,
            },
          },
        },
        xaxis: {
          categories:res.labels,
          axisBorder: {
            show: false,
          },
        },
        yaxis: {
          labels: {
            show: false,
          },
        },
        tooltip: {
          theme: 'dark',
        },
      };
    })


    this.service.getTaxReport().subscribe((res)=>{
      this.total=res.total
      this.taxChart = {
        series: [
          {
            name: 'Kes',
            data: res.data,
          }
        ],
  
        chart: {
          type: 'bar',
          fontFamily: "'Plus Jakarta Sans', sans-serif;",
          foreColor: '#adb0bb',
          toolbar: {
            show: false,
          },
          height: 250,
        },
        colors: [
          // '#ECF2FF',
          // '#ECF2FF',
          // '#ECF2FF',
          // '#ECF2FF',
          // '#ECF2FF',
          // '#5D87FF',
        ],
        plotOptions: {
          bar: {
            borderRadius: 4,
            columnWidth: '45%',
            distributed: true,
            endingShape: 'rounded',
          },
        },
        dataLabels: {
          enabled: false,
        },
        legend: {
          show: false,
        },
        grid: {
          yaxis: {
            lines: {
              show: false,
            },
          },
        },
        xaxis: {
          categories:res.labels,
          axisBorder: {
            show: false,
          },
        },
        yaxis: {
          labels: {
            show: false,
          },
        },
        tooltip: {
          theme: 'dark',
        },
      };
    })
  }
  
}
