import { Component, inject } from '@angular/core';
import { Book, Calendar, ChevronDown, LucideAngularModule, Map, MapPin, Maximize2, Search, ThumbsUp, User, X } from 'lucide-angular';
import { CommonModule } from '@angular/common';
import { Fiscalization, FiscalizationService } from '../../../services/fiscalization.service';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { FiscalizationSkeleton } from "../../skeleton-loading/fiscalization-skeleton/fiscalization-skeleton";

@Component({
  selector: 'app-last-fiscalizations',
  imports: [CommonModule, LucideAngularModule, FiscalizationSkeleton],
  templateUrl: './last-fiscalizations.html',
  styleUrl: './last-fiscalizations.scss',
})
export class LastFiscalizations {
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
  public readonly lastFiscalizations$: Observable<Fiscalization[]> =
    this.fiscalizationService.getFiscalizations().pipe(
      map(result => result.latestFiscalizations)
    );

  onAccess(f: Fiscalization) {
    alert(`Acessando: ${f.name}`);
    console.log('Simulated access to fiscalization:', f);
  }
}
