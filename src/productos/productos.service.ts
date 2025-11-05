import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producto } from './productos.entity';
import { CreateProductoDto } from './dto/create-productos.dto';
import { UpdateProductoDto } from './dto/update-productos.dto';

@Injectable()
export class ProductosService {
  constructor(
    @InjectRepository(Producto)
    private readonly productosRepository: Repository<Producto>,
  ) {}

  async findAll(): Promise<Producto[]> {
    return await this.productosRepository.find();
  }

  async findOne(id: number): Promise<Producto> {
    const producto = await this.productosRepository.findOne({ where: { id } });
    if (!producto) {
      throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    }
    return producto;
  }

  async create(data: CreateProductoDto): Promise<Producto> {
    const nuevo = this.productosRepository.create(data);
    return await this.productosRepository.save(nuevo);
  }

  async update(id: number, data: UpdateProductoDto): Promise<Producto> {
    const producto = await this.findOne(id);
    const actualizado = Object.assign(producto, data);
    return await this.productosRepository.save(actualizado);
  }

  async remove(id: number): Promise<{ message: string }> {
    const producto = await this.findOne(id);
    await this.productosRepository.remove(producto);
    return { message: `Producto con ID ${id} eliminado correctamente` };
  }
}
