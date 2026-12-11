import { Component, OnInit, ViewChild } from '@angular/core';
import {
  ApexChart,
  ChartComponent,
  ApexDataLabels,
  ApexLegend,
  ApexTooltip,
  ApexAxisChartSeries,
  ApexPlotOptions,
  ApexGrid,
  ApexXAxis,
  ApexYAxis,
  NgApexchartsModule,
} from 'ng-apexcharts';
import { MaterialModule } from '../../../material.module';
import { TablerIconsModule } from 'angular-tabler-icons';
import { CoreService } from 'src/app/services/core.service';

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

@Component({
  selector: 'app-yearly-sales',
  standalone: true,
  imports: [NgApexchartsModule, MaterialModule, TablerIconsModule],
  templateUrl: './yearly-sales.component.html',
})
export class AppYearlySalesComponent implements OnInit {
  total=0;
  @ViewChild('chart') chart: ChartComponent = Object.create(null);
  public yearlysaleChart: Partial<yearlysaleChart> | any={};

  constructor(public service:CoreService) {
    
  }
  ngOnInit(): void {
    this.service.getSalesReport().subscribe((res)=>{
      this.total=res.total
      this.yearlysaleChart = {
        series: [
          {
            name: 'Kes',
            data: res.data,
          },
        ],
  
        chart: {
          type: 'bar',
          fontFamily: "'Plus Jakarta Sans', sans-serif;",
          foreColor: '#adb0bb',
          toolbar: {
            show: false,
          },
          height: 200,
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
