import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { GrpcMethod } from '@nestjs/microservices';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @GrpcMethod('CategoriesServiceGrpc', 'CreateCategory')
  create(data:CreateCategoryDto) {
    console.log(data)
    return this.categoriesService.create(data);
  }

  @GrpcMethod('CategoriesServiceGrpc', 'GetAllCategories')
  findAll() {
    return this.categoriesService.findAll();
  }

  @GrpcMethod('CategoriesServiceGrpc', 'GetCategory')
  findOne(data:{id:number}) {
    return this.categoriesService.findOne(data.id);
  }

  @GrpcMethod('CategoriesServiceGrpc', 'UpdateCategory')
  update(data: { id: number } & UpdateCategoryDto) {
    return this.categoriesService.update(data.id, data);
  }

  @GrpcMethod('CategoriesServiceGrpc', 'DeleteCategory')
  remove(data:{id:number}) {
    return this.categoriesService.remove(data.id);
  }

  @GrpcMethod('CategoriesServiceGrpc', 'GetCategoryByName')
  findByName(@Body('name') name: string) {
    return this.categoriesService.findByName(name);
  }
}
