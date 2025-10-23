import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';


const DEFAULT_CHART_OPTIONS: ChartConfiguration['options'] = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: true,
      position: 'top'
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: {
        color: 'rgba(0, 0, 0, 0.1)'
      }
    },
    x: {
      grid: {
        color: 'rgba(0, 0, 0, 0.1)'
      }
    }
  }
};

@Component({
  selector: 'app-chart-visualization',
  standalone: true,
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './chart-visualization.component.html',
  styleUrl: './chart-visualization.component.scss'
})
export class ChartVisualizationComponent implements OnInit {
  @Input() title: string = '';
  @Input() subtitle: string = '';
  @Input() iconClass: string = 'bi bi-bar-chart';
  @Input() chartType: ChartType = 'bar';
  @Input() data: any[] = [];
  @Input() dataKey: string = '';
  @Input() labelKey: string = '';

  chartData: ChartData = {
    labels: [],
    datasets: []
  };

  @Input() chartOptions: Partial<ChartConfiguration['options']> = DEFAULT_CHART_OPTIONS

  ngOnInit() {
    this.updateChart();
  }

  updateChart() {
    const labels = this.data.map(item => item[this.labelKey]);
    const values = this.data.map(item => item[this.dataKey]);

    this.chartOptions = { ...DEFAULT_CHART_OPTIONS, ...this.chartOptions };

    this.chartData = {
      labels: labels,
      datasets: [{
        label: this.title,
        data: values,
        backgroundColor: this.getBackgroundColors(labels.length),
        borderColor: this.getBorderColors(labels.length),
        borderWidth: 2,
        borderRadius: 4,
        borderSkipped: false
      }]
    };
  }

  private getBackgroundColors(count: number): string[] {
    const colors = [
      'rgba(54, 162, 235, 0.8)',
      'rgba(255, 99, 132, 0.8)',
      'rgba(255, 205, 86, 0.8)',
      'rgba(75, 192, 192, 0.8)',
      'rgba(153, 102, 255, 0.8)',
      'rgba(255, 159, 64, 0.8)',
      'rgba(199, 199, 199, 0.8)',
      'rgba(83, 102, 255, 0.8)'
    ];
    
    return Array.from({ length: count }, (_, i) => colors[i % colors.length]);
  }

  private getBorderColors(count: number): string[] {
    const colors = [
      'rgba(54, 162, 235, 1)',
      'rgba(255, 99, 132, 1)',
      'rgba(255, 205, 86, 1)',
      'rgba(75, 192, 192, 1)',
      'rgba(153, 102, 255, 1)',
      'rgba(255, 159, 64, 1)',
      'rgba(199, 199, 199, 1)',
      'rgba(83, 102, 255, 1)'
    ];
    
    return Array.from({ length: count }, (_, i) => colors[i % colors.length]);
  }
}
