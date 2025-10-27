import { Component } from '@angular/core';
import { Calendar, ChevronDown, Globe, LucideAngularModule, Maximize2, Menu, Search, User } from "lucide-angular";

@Component({
  selector: 'app-header',
  imports: [LucideAngularModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  public readonly Globe = Globe;
  public readonly Menu = Menu;
  public readonly User = User;
  public readonly Search = Search;
  public readonly ChevronDown = ChevronDown;
  public readonly Maximize2 = Maximize2;
  public readonly Calendar = Calendar;
}
