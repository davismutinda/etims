import { Component, OnInit, ViewChild } from '@angular/core';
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
} from 'ng-apexcharts';
import { MaterialModule } from '../../../material.module';
import { TablerIconsModule } from 'angular-tabler-icons';
import { CoreService } from 'src/app/services/core.service';

export interface salesoverviewChart {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  tooltip: ApexTooltip;
  legend: ApexLegend;
  stroke: ApexStroke;
}
@Component({
  selector: 'app-sales-overview',
  standalone: true,
  imports: [MaterialModule, NgApexchartsModule, TablerIconsModule],
  templateUrl: './sales-overview.component.html',
})
export class AppSalesOverviewComponent implements OnInit {
  @ViewChild('chart') chart: ChartComponent = Object.create(null);
  public salesoverviewChart!: Partial<salesoverviewChart> | any;
  data:any={}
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
          height: 195,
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
  }
}
