import { Component, inject, InputSignal, Signal, signal } from '@angular/core';
import { SignOut } from '@primeicons/angular/sign-out';
import { SidebarModule } from 'primeng/sidebar';
import { ThLarge, Users, Briefcase } from '@primeicons/angular';
import { ActivatedRoute, isActive, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { TooltipModule } from 'primeng/tooltip';
import { ButtonDirective } from 'primeng/button';
import { Cog } from '@primeicons/angular/cog';
import { DividerModule } from 'primeng/divider';
import { AvatarModule } from 'primeng/avatar';
import { AvatarGroupModule } from 'primeng/avatargroup';
import { SettingsBar } from '../settings-bar/settings-bar';
import { AuthService } from '../services/auth_service/auth-service';
import { SelectButtonModule } from 'primeng/selectbutton';
import { FormField } from '@angular/forms/signals';
import { CardModule } from 'primeng/card';
import { Box } from '@primeicons/angular/box';
import { ShoppingCart } from '@primeicons/angular/shopping-cart';
import { History } from '@primeicons/angular/history';

@Component({
  imports: [
    History,
    ShoppingCart,
    Box,
    SignOut,
    CardModule,
    SelectButtonModule,
    AvatarGroupModule,
    AvatarModule,
    DividerModule,
    Cog,
    RouterLinkActive,
    TooltipModule,
    ThLarge,
    Briefcase,
    Users,
    SidebarModule,
    RouterLink,
    ButtonDirective,
    RouterOutlet,
    SettingsBar,
    FormField
],
  selector: 'app-side-bar',
  styleUrl: './side-bar.css',
  templateUrl: './side-bar.html',
})
export class SideBar {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private empData:any;
  private empName:string='';
  private empRoles:string='';

  private settings:any=[
    {label: 'Account', value:'account'},
    {label: 'Prefrences', value:'prefrences'},
  ];
  private setting=signal<string>("account");


  activeRoute = signal<any[]>([]);

  constructor(
    private authService: AuthService,
  ){
    const snapshot = this.route.snapshot;
    this.activeRoute.set(snapshot.url)
    this.empData =  authService.getEmpData();
    this.empName = this.empData['first_name']+' '+this.empData['last_name'];
    this.empRoles = this.empData['roles'].toLowerCase();
  }
  isDashboardActive = isActive('/home/dashboard',this.router)
  isCustomersActive = isActive('/home/customers',this.router)
  isEmployeesActive = isActive('/home/employees',this.router)
  isStockActive = isActive('/home/stock',this.router)
  isOrdersActive = isActive('/home/orders',this.router)
  isSessionsActive = isActive('/home/sessions',this.router)
  
  isactive(path:string){
    console.log(this.isDashboardActive())
     return isActive(path,this.router)()
  }

  isSettingsActive = isActive('/settings', this.router, {
    paths: 'subset',
    queryParams: 'ignored',
    fragment: 'ignored',
    matrixParams: 'ignored',
  });

  sidebardt = {
    menuButton: {
      icon: {
        size: 40,
      }
    },
  }
}
