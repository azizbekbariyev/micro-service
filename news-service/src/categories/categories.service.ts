import { Injectable } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Category } from './entities/category.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private categoryRepository: Repository<Category>,
  ) {}
  async create(createCategoryDto: CreateCategoryDto) {
    const category = await this.categoryRepository.save(createCategoryDto);
    return {
      category,
    };
  }

  async findAll() {
    const categories = await this.categoryRepository.find();
    return {
      categories,
    };
  }

  async findOne(id: number) {
    const category = await this.categoryRepository.findOneBy({ id });
    return {
      category,
    };
  }

  async update(id: number, updateCategoryDto: UpdateCategoryDto) {
    const category = await this.categoryRepository.update(
      id,
      updateCategoryDto,
    );
    return {
      category,
    };
  }

  async remove(id: number) {
    await this.categoryRepository.delete(id);
    return {
      id,
    };
  }

  findByName(name: string) {
    const category = this.categoryRepository.findOneBy({ name });
    return {
      category,
    };
  }
}
