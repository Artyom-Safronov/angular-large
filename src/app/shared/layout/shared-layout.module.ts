import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { ButtonModule } from "primeng/button";
import { MenuModule } from "primeng/menu";
import { MenubarModule } from "primeng/menubar";
import { SidebarModule } from "primeng/sidebar";
import { BreadcrumbModule } from "primeng/breadcrumb";
import { AvatarModule } from "primeng/avatar";
import { BadgeModule } from "primeng/badge";
import { CardModule } from "primeng/card";
import { AppLayoutComponent } from "./components/app-layout/app-layout.component";
import { TopNavbarComponent } from "./components/top-navbar/top-navbar.component";
import { SideNavigationComponent } from "./components/side-navigation/side-navigation.component";
import { PageContentComponent } from "./components/page-content/page-content.component";
import { BreadcrumbBarComponent } from "./components/breadcrumb-bar/breadcrumb-bar.component";
import { FooterBarComponent } from "./components/footer-bar/footer-bar.component";

const COMPONENTS = [
    AppLayoutComponent,
    TopNavbarComponent,
    SideNavigationComponent,
    PageContentComponent,
    BreadcrumbBarComponent,
    FooterBarComponent
];

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        TranslateModule,
        ButtonModule,
        MenuModule,
        MenubarModule,
        SidebarModule,
        BreadcrumbModule,
        AvatarModule,
        BadgeModule,
        CardModule,
        ...COMPONENTS
    ],
    exports: COMPONENTS
})
export class SharedLayoutModule {}
