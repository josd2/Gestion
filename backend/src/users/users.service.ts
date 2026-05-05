import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from 'src/models/user/user';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {

  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>
  ) {}

  getUserByLogin(login: string): Promise<UserEntity | null> {
    return this.userRepository.findOne({
      where: { login }
    });
  }

  async create(data) {
    const existe = await this.userRepository.findOne({
      where: { login: data.login },
    });

    if (existe) {
      throw new BadRequestException('El usuario ya existe');
    }

    const hash = bcrypt.hashSync(data.pass, 10);

    const user = this.userRepository.create({
      ...data,
      pass: hash,
    });

    return this.userRepository.save(user);
  }

  async findAll() {
    return this.userRepository.find({
      select: ['id', 'nombre', 'login', 'role'] // no devolver pass
    });
  }

  async findOne(id: number) {
    const user = await this.userRepository.findOne({
      where: { id },
      select: ['id', 'nombre', 'login', 'role']
    });

    if (!user) throw new NotFoundException('Usuario no encontrado');

    return user;
  }

  async update(id: number, data) {
    const user = await this.userRepository.findOne({ where: { id } });

    if (!user) throw new NotFoundException('Usuario no encontrado');

    if (data.pass) {
      data.pass = bcrypt.hashSync(data.pass, 10);
    }

    await this.userRepository.update(id, data);

    return this.findOne(id);
  }

  async remove(id: number) {
    const user = await this.userRepository.findOne({ where: { id } });

    if (!user) throw new NotFoundException('Usuario no encontrado');

    await this.userRepository.delete(id);

    return { message: 'Usuario eliminado' };
  }
}