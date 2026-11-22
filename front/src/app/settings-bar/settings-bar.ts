import { Component } from '@angular/core';
import { SidebarModule } from 'primeng/sidebar';
import { SideBar } from '../side-bar/side-bar';

@Component({
  imports: [
    SidebarModule,
    SideBar
],
  selector: 'app-settings-bar',
  styleUrl: './settings-bar.css',
  templateUrl: './settings-bar.html',
})
export class SettingsBar {}
