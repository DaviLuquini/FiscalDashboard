import { Component } from '@angular/core';
import { Header } from "../../components/header/header";
import { Sidebar } from "../../components/sidebar/sidebar";
import { Subheader } from "../../components/subheader/subheader";
import { CardCompanyNumbers } from "../../components/dashboard/card-company-numbers/card-company-numbers";
import { CardCompanyGraphics } from "../../components/dashboard/card-company-graphics/card-company-graphics";

@Component({
  selector: 'app-home',
  imports: [Header, Sidebar, Subheader, CardCompanyNumbers, CardCompanyGraphics],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

}
