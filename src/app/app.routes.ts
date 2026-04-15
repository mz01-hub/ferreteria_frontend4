import { Routes } from '@angular/router';
import { ProductoListComponent } from './features/productos/producto-list.component';
import { ProductoFormComponent } from './features/productos/producto-form.component';

export const routes: Routes = [
  { path: '', component: ProductoListComponent },
  { path: 'productos', component: ProductoListComponent },
  { path: 'productos/nuevo', component: ProductoFormComponent },
  { path: 'productos/editar/:id', component: ProductoFormComponent },
];