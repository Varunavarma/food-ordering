import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Api {

  constructor(private http: HttpClient) {}

  getAllFoods() {
    return this.http.get(
      'https://www.themealdb.com/api/json/v1/1/search.php?s='
    );
  }

  getSingleFood(id: string) {
    return this.http.get(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
    );
  }

}