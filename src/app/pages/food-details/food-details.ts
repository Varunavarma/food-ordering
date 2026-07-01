import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-food-details',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './food-details.html',
  styleUrl: './food-details.css'
})
export class FoodDetails {}