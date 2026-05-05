import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { TramiteEntity } from 'src/models/tramite/tramite';
import { Repository } from 'typeorm';

@Injectable()
export class TramiteService {
  constructor(
    @InjectRepository(TramiteEntity)
    private repo: Repository<TramiteEntity>,
  ) {}

  create(data: Partial<TramiteEntity>) {
    return this.repo.save(data);
  }

  findAll() {
    return this.repo.find();
  }

  update(id: number, data: Partial<TramiteEntity>) {
    return this.repo.update(id, data);
  }

  changeEstado(id: number, estado) {
    return this.repo.update(id, { estado });
  }
}