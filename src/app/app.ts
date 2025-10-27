import { Component, signal } from '@angular/core';
import { LucideAngularModule } from "lucide-angular";
import { Home } from "./pages/home/home";

@Component({
  selector: 'app-root',
  imports: [LucideAngularModule, Home],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('HomeFiscal.FrontEnd');
}
