import { Component } from '@angular/core';
import { Api } from '../../api';
import { FoodCard } from '../../ui/food-card/food-card';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [FoodCard],
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})
export class Menu {

  foods: any[] = [];

  constructor(private api: Api) {}

  ngOnInit() {

    this.api.getAllFoods().subscribe({
      next: (res: any) => {
        this.foods = res.meals;
      },
      error: (err) => {
        console.log(err);
      }
    });

  }

}