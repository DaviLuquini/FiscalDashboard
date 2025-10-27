import { Component } from '@angular/core';
import { ChartNoAxesCombined, Columns4, LucideAngularModule, Mail, MapPin } from 'lucide-angular';

@Component({
  selector: 'app-card-company-numbers',
  imports: [LucideAngularModule],
  templateUrl: './card-company-numbers.html',
  styleUrl: './card-company-numbers.scss',
})
export class CardCompanyNumbers {
  public readonly Columns4 = Columns4;
  public readonly ChartNoAxesCombined = ChartNoAxesCombined;
  public readonly Mail = Mail;
  public readonly MapPin = MapPin;
}
