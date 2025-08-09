import { Routes } from '@angular/router';

export const APP_ROUTES: Routes = [
	{
		path: '',
		redirectTo: 'crud',
		pathMatch: 'full'
	},
	{
		path: 'crud',
		loadComponent: () => import('./crud/crud.component').then(m => m.CrudComponent),
		children: [
		  {
			path: 'create',
			loadComponent: () => import('./crud/create/create.component').then(m => m.CreateComponent)
		  },
		  {
			path: 'read',
			loadComponent: () => import('./crud/read/read.component').then(m => m.ReadComponent)
		  },
		  {
			path: '',
			redirectTo: 'read',
			pathMatch: 'full'
		  }
		]
	}
];
