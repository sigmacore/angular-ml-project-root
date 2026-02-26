import { HttpClientModule } from '@angular/common/http';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { ForecastDashboardComponent } from './forecast-dashboard/forecast-dashboard';

imports: [
  BrowserModule,
  FormsModule,
  HttpClientModule
]

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, ForecastDashboardComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}

