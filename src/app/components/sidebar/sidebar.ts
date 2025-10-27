import { Component } from '@angular/core';
import { ChartNoAxesCombined, ChevronDown, Columns4, House, LucideAngularModule, Mail, MapPin, Menu, Settings } from "lucide-angular";
import { SidebarButton } from "./components/sidebar-button/sidebar-button";

@Component({
  selector: 'app-sidebar',
  imports: [LucideAngularModule, SidebarButton],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  public readonly ChevronDown = ChevronDown;
  public readonly House = House;
  public readonly Settings = Settings;
  public readonly Menu = Menu;
  public readonly Columns4 = Columns4;
  public readonly ChartNoAxesCombined = ChartNoAxesCombined;
  public readonly Mail = Mail;
  public readonly MapPin = MapPin;
}
