import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ForecastService } from '../services/forecast';
import { Observable } from 'rxjs/internal/Observable';

@Component({
  selector: 'app-forecast-dashboard',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './forecast-dashboard.html',
  styleUrls: ['./forecast-dashboard.css']
})

export class ForecastDashboardComponent {

  products = ['A101', 'B202', 'C303'];

  selectedProduct = 'A101';
  price = 10;
  promotion = false;

  loading = false;
  result: any = null;
  error: string | null = null;

  constructor(private forecastService: ForecastService) {}
  result$!: Observable<any>;

  predict() {
    this.loading = true;

    const payload = {
      product_id: this.selectedProduct,
      price: this.price,
      promotion: this.promotion
    };

    this.result$ = this.forecastService.predict(payload);

    this.result$.subscribe({
      next: (res) => {
        this.result = res;
        this.loading = false;
      },
      error: () => {
        this.error = 'Prediction API error';
        this.loading = false;
      }
    });
  }
}