import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-food-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './food-card.html',
  styleUrl: './food-card.css'
})
export class FoodCard {
  @Input() foodData: any;
}