import { Inject, Injectable } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { type ClientGrpc } from '@nestjs/microservices';

interface CategoryServiceGrpc{
  CreateCategory(createCategoryDto: CreateCategoryDto): Promise<any>;
  GetAllCategories(data:{}): Promise<any>;
  GetCategory(data:{id: number}): Promise<any>;
  UpdateCategory(data: { id: number } & UpdateCategoryDto): Promise<any>;
  DeleteCategory(data:{id: number}): Promise<any>;
}

@Injectable()
export class CategoriesService {
  private categoryService: CategoryServiceGrpc;

  constructor(
    @Inject('CATEGORIES_SERVICE')
    private client: ClientGrpc,
  ) {}

  onModuleInit() {
    this.categoryService = this.client.getService<CategoryServiceGrpc>('CategoriesServiceGrpc');
  }
  create(createCategoryDto: CreateCategoryDto) {
    return this.categoryService.CreateCategory(createCategoryDto);
  }

  findAll() {
    return this.categoryService.GetAllCategories({});
  }

  findOne(id: number) {
    return this.categoryService.GetCategory({id});
  }

  update(id: number, updateCategoryDto: UpdateCategoryDto) {
    return this.categoryService.UpdateCategory({id, ...updateCategoryDto});
  }

  remove(id: number) {
    return this.categoryService.DeleteCategory({id});
  }
}
