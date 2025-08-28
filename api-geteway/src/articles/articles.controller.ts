// src/articles/articles.controller.ts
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
} from "@nestjs/common";
import { ArticlesService } from "./articles.service";
import { CreateArticleDto } from "./dto/create-article.dto";
import { UpdateArticleDto } from "./dto/update-article.dto";
import { Observable } from "rxjs";
import { ApiBearerAuth, ApiOperation, ApiTags } from "@nestjs/swagger";
import { JwtAuthGuard } from "src/common/guards/user.guard";
import { RolesGuard } from "src/common/guards/role.guard";
import { Roles } from "src/common/decorators/roles-auth.decorator";

interface ArticleResponse {
  id: number;
  title: string;
  content: string;
  createdAt: string;
  authorId: number;
  categoryId: number;
}

@ApiTags("articles")
@Controller("articles")
export class ArticlesController {
  constructor(private readonly articlesService: ArticlesService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("author", "admin")
  @ApiBearerAuth()
  @ApiOperation({ summary: "Create new article" })
  create(
    @Body() createArticleDto: CreateArticleDto
  ): Observable<ArticleResponse> {
    return this.articlesService.create(createArticleDto);
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("author", "admin", "user")
  @ApiBearerAuth()
  @ApiOperation({ summary: "Get all articles" })
  findAll(): Observable<ArticleResponse[]> {
    return this.articlesService.findAll();
  }

  @Get(":id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("author", "admin", "user")
  @ApiBearerAuth()
  @ApiOperation({ summary: "Get article by ID" })
  findOne(@Param("id", ParseIntPipe) id: number) {
    return this.articlesService.findOne(id);
  }

  @Patch(":id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("author", "admin")
  @ApiBearerAuth()
  @ApiOperation({ summary: "Update article" })
  update(
    @Param("id", ParseIntPipe) id: number,
    @Body() updateArticleDto: UpdateArticleDto
  ): Observable<ArticleResponse> {
    return this.articlesService.update(id, updateArticleDto);
  }

  @Delete(":id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("admin")
  @ApiBearerAuth()
  @ApiOperation({ summary: "Delete article" })
  remove(@Param("id", ParseIntPipe) id: number): Observable<ArticleResponse> {
    return this.articlesService.remove(id);
  }
}
