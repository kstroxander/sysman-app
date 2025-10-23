import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnalyticsService, AnalyticsMetrics } from './services/analytics.service';
import { MetricsCardComponent } from './components/metrics-card/metrics-card.component';
import { MapVisualizationComponent } from './components/map-visualization/map-visualization.component';
import { ChartVisualizationComponent } from './components/chart-visualization/chart-visualization.component';
import { Subscription } from 'rxjs';
import { ChartConfiguration } from 'chart.js';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule, 
    MetricsCardComponent, 
    MapVisualizationComponent, 
    ChartVisualizationComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent implements OnInit, OnDestroy {
  metrics: AnalyticsMetrics | null = null;
  loading = false;
  error: string | null = null;
  isDarkTheme = false;
  themeIcon = 'bi bi-moon';
  lastUpdated: Date | null = null;
  horizontalBarCharOptions: Partial<ChartConfiguration['options']> = {
    indexAxis: 'y',
  }
  private subscription: Subscription = new Subscription();

  constructor(private analyticsService: AnalyticsService) {}

  ngOnInit() {
    this.loadTheme();
    this.loadData();
    
    // Auto-refresh every 30 seconds
    setInterval(() => {
      this.loadData();
    }, 30000);
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  loadData() {
    this.loading = true;
    this.error = null;

    this.subscription.add(
      this.analyticsService.getMetrics().subscribe({
        next: (data) => {
          this.metrics = data;
          this.loading = false;
          this.lastUpdated = new Date();
        },
        error: (err) => {
          this.error = 'Error al cargar datos de analíticas. Por favor verifica que la API esté ejecutándose.';
          this.loading = false;
          console.error('Error loading analytics:', err);
        }
      })
    );
  }

  refreshData() {
    this.loadData();
  }

  toggleTheme() {
    this.isDarkTheme = !this.isDarkTheme;
    this.themeIcon = this.isDarkTheme ? 'bi bi-sun' : 'bi bi-moon';
    
    document.documentElement.setAttribute('data-theme', this.isDarkTheme ? 'dark' : 'light');
    localStorage.setItem('theme', this.isDarkTheme ? 'dark' : 'light');
  }

  private loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    this.isDarkTheme = savedTheme === 'dark';
    this.themeIcon = this.isDarkTheme ? 'bi bi-sun' : 'bi bi-moon';
    document.documentElement.setAttribute('data-theme', savedTheme);
  }
}
