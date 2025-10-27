import { Component } from '@angular/core';
import { ChevronDown, LucideAngularModule, Maximize2, X } from 'lucide-angular';

@Component({
  selector: 'app-last-fiscalizations',
  imports: [LucideAngularModule],
  templateUrl: './last-fiscalizations.html',
  styleUrl: './last-fiscalizations.scss',
})
export class LastFiscalizations {
  public readonly ChevronDown = ChevronDown;
  public readonly Maximize2 = Maximize2;
  public readonly X = X;
}
