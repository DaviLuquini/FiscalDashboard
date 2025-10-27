import { Component } from '@angular/core';
import { CardCompanyNumbers } from "./card-company-numbers/card-company-numbers";

@Component({
  selector: 'app-dashboard',
  imports: [CardCompanyNumbers],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {

}
