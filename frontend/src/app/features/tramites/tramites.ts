import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TramitesService } from '../../core/services/tramites';

@Component({
  selector: 'app-tramites',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tramites.html'
})
export class Tramites implements OnInit {
  service = inject(TramitesService);

  tramites = signal<any[]>([]);

  empresaId = 1;
  estado = 'EN_PROCESO';
  fecha = '';
  monto = 0;

  ngOnInit() {
    this.load();
  }

  load() {
    this.service.getAll().subscribe((res: any) => {
      this.tramites.set(res);
    });
  }

  create() {
    this.service.create({
      empresa: { id: this.empresaId },
      estado: this.estado,
      fecha: this.fecha,
      monto: this.monto
    }).subscribe(() => this.load());
  }

  delete(id: number) {
    this.service.delete(id).subscribe(() => this.load());
  }
}