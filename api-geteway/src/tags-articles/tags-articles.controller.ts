import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { TagsArticlesService } from './tags-articles.service';
import { CreateTagsArticleDto } from './dto/create-tags-article.dto';
import { UpdateTagsArticleDto } from './dto/update-tags-article.dto';
import { Observable } from 'rxjs';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/common/guards/user.guard';
import { RolesGuard } from 'src/common/guards/role.guard';
import { Roles } from 'src/common/decorators/roles-auth.decorator';

@ApiTags('tags-articles')
@Controller('tags-articles')
export class TagsArticlesController {
  constructor(private readonly tagsArticlesService: TagsArticlesService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create new article-tag relation' })
  create(@Body() createTagsArticleDto: CreateTagsArticleDto){
    return this.tagsArticlesService.create(createTagsArticleDto);
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('user', 'admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all article-tag relations' })
  findAll(){
    return this.tagsArticlesService.findAll();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('user', 'admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get article-tag relation by ID' })
  findOne(@Param('id', ParseIntPipe) id: number){
    return this.tagsArticlesService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update article-tag relation' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTagsArticleDto: UpdateTagsArticleDto
  ){
    return this.tagsArticlesService.update(id, updateTagsArticleDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete article-tag relation' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.tagsArticlesService.remove(id);
  }
}
