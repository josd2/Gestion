import { Component, inject, signal } from '@angular/core';
import { EmpresasService } from '../../core/services/empresas';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-empresas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './empresas.html',
  styleUrl: './empresas.css',
})
export class Empresas {

  private service = inject(EmpresasService);

  empresas = signal<any[]>([]);
  nombre = '';

  ngOnInit() {
    this.load();
  }

  load() {
    this.service.getAll().subscribe((data: any) => {
      this.empresas.set(data);
    });
  }

  create() {
    if (!this.nombre) return;

    this.service.create({ nombre: this.nombre }).subscribe(() => {
      this.nombre = '';
      this.load();
    });
  }

  delete(id: number) {
    this.service.delete(id).subscribe(() => {
      this.load();
    });
  }
}