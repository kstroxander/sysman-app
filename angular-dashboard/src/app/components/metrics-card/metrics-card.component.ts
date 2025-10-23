import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-metrics-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './metrics-card.component.html',
  styleUrl: './metrics-card.component.scss'
})
export class MetricsCardComponent {
  @Input() title: string = '';
  @Input() value: number = 0;
  @Input() subtitle: string = '';
  @Input() icon: string = '';
  @Input() iconClass: string = 'primary';
  @Input() isDarkTheme: boolean = false;
  
  hoverState: 'normal' | 'hovered' = 'normal';
}
