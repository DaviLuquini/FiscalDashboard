import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { LucideAngularModule, ChevronDown, Maximize2, X, Search, Map, User, MapPin, Calendar, Book, ThumbsUp } from 'lucide-angular';
import { Observable, map } from 'rxjs';
import { FiscalizationService, Fiscalization } from '../../../services/fiscalization.service';
import { FiscalizationSkeleton } from "../../skeleton-loading/fiscalization-skeleton/fiscalization-skeleton";

@Component({
  selector: 'app-next-fiscalizations',
  imports: [CommonModule, LucideAngularModule, FiscalizationSkeleton],
  templateUrl: './next-fiscalizations.html',
  styleUrl: './next-fiscalizations.scss',
})
export class NextFiscalizations {
  private readonly fiscalizationService = inject(FiscalizationService);
  public readonly ChevronDown = ChevronDown;
  public readonly Maximize2 = Maximize2;
  public readonly X = X;
  public readonly Search = Search;
  public readonly User = User;
  public readonly Map = Map;
  public readonly MapPin = MapPin;
  public readonly Calendar = Calendar;
  public readonly Book = Book;
  public readonly ThumbsUp = ThumbsUp;
  public readonly nextFiscalizations$: Observable<Fiscalization[]> =
    this.fiscalizationService.getFiscalizations().pipe(
      map(result => result.upcomingFiscalizations)
    );

  onAccess(f: Fiscalization) {
    alert(`Acessando: ${f.name}`);
    console.log('Simulated access to fiscalization:', f);
  }
}
