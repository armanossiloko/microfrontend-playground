import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ShellComponent } from './shell/shell';
import { ErrorComponent } from './error/error';
import { MicrofrontendContainerComponent } from './microfrontend-container/microfrontend-container.component';

export const APP_ROUTES: Routes = [
    {
        path: '',
        component: ShellComponent,
        children: [
            {
				path: '',
				redirectTo: 'home',
				pathMatch: 'full'
			},
            {
				path: 'home',
				component: HomeComponent
			},
            {
                path: 'apps',
				component: MicrofrontendContainerComponent,
                children: [
					// {
					// 	path: '',
					// 	redirectTo: 'dashboard',
					// 	pathMatch: 'full'
					// },
					// {
					// 	path: 'dashboard',
					// 	component: DashboardComponent
					// },
                ]
            },
        ]
    },
    {
        path: '**',
        component: ShellComponent,
		children: [
			{
				path: '',
				redirectTo: 'error',
				pathMatch: 'full'
			},
            {
				path: 'home',
				component: ErrorComponent
			},
		]
        // component: ErrorComponent
    }
];
