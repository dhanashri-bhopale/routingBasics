import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { PostsComponent } from './shared/component/posts/posts.component';

import { HttpClientModule } from '@angular/common/http';
import { NavbarComponent } from './shared/component/navbar/navbar.component';
import { HomeDashboardComponent } from './shared/component/home-dashboard/home-dashboard.component';
import { UsersDashboardComponent } from './shared/component/users-dashboard/users-dashboard.component';
import { ProductsDashboardComponent } from './shared/component/products-dashboard/products-dashboard.component';
import { AppRoutingModule } from './app-routing.module';
import { RouterModule } from '@angular/router';
import { PostsCardComponent } from './shared/component/posts-card/posts-card.component';

@NgModule({
  declarations: [
    AppComponent,
    PostsComponent,
    NavbarComponent,
    HomeDashboardComponent,
    UsersDashboardComponent,
    ProductsDashboardComponent,
    PostsCardComponent,
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    RouterModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
