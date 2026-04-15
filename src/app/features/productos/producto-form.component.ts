import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { ProductoService } from '../../services/producto.service';
import { Producto } from '../../models/producto';

@Component({
  selector: 'app-producto-form',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './producto-form.component.html',
  styleUrl: './producto-form.component.scss'
})
export class ProductoFormComponent implements OnInit {

  producto: Producto = {
    id: 0,
    nombreArticulo: '',
    precio: 0,
    existencia: 0
  };

  esEdicion: boolean = false;

  constructor(
    private productoService: ProductoService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.esEdicion = true;
      this.productoService.obtenerProductoPorId(+id).subscribe({
        next: (prog) => this.producto = prog,
        error: (err) => console.error('Error al cargar producto:', err)
      });
    }
  }

  guardar() {
    if (this.esEdicion) {
      this.productoService.actualizarProducto(this.producto.id, this.producto).subscribe(() => {
        this.router.navigate(['/productos']);
      });
    } else {
      this.productoService.crearProducto(this.producto).subscribe(() => {
        this.router.navigate(['/productos']);
      });
    }
  }
}