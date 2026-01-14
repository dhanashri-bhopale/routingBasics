import { Component, NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { HomeDashboardComponent } from "./shared/component/home-dashboard/home-dashboard.component";
import { UsersDashboardComponent } from "./shared/component/users-dashboard/users-dashboard.component";
import { ProductsDashboardComponent } from "./shared/component/products-dashboard/products-dashboard.component";
import { PostsComponent } from "./shared/component/posts/posts.component";

const routes : Routes = [
    {
        path : 'home',
        component : HomeDashboardComponent
    },
    {
        path : 'users',
        component : UsersDashboardComponent
    },
    {
        path : 'products',
        component : ProductsDashboardComponent
    },
    {
        path : '',
        component : HomeDashboardComponent
    },
    {
        path : 'posts',
        component : PostsComponent
    }
]

@NgModule({
    imports : [
        RouterModule.forRoot(routes)
    ]
})

export class AppRoutingModule{

}