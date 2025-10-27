import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Calendar, ChevronDown, LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-subheader',
  imports: [LucideAngularModule, CommonModule],
  templateUrl: './subheader.html',
  styleUrl: './subheader.scss',
})
export class Subheader {
  public readonly Calendar = Calendar;
  public readonly ChevronDown = ChevronDown;
  public readonly currentDate = new Date();
}
