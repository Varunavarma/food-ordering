import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-todays-special',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './todays-special.html',
  styleUrl: './todays-special.css'
})
export class TodaysSpecial {}