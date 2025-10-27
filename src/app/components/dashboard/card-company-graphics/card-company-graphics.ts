import { Component } from '@angular/core';
import { LucideAngularModule, ChevronDown, Maximize2, X } from 'lucide-angular';

@Component({
  selector: 'app-card-company-graphics',
  imports: [LucideAngularModule],
  templateUrl: './card-company-graphics.html',
  styleUrl: './card-company-graphics.scss',
})
export class CardCompanyGraphics {
  public readonly ChevronDown = ChevronDown;
  public readonly Maximize2 = Maximize2;
  public readonly X = X;
}
