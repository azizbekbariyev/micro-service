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
import { LikesService } from './likes.service';
import { CreateLikeDto } from './dto/create-like.dto';
import { UpdateLikeDto } from './dto/update-like.dto';
import { Observable } from 'rxjs';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/common/guards/user.guard';
import { RolesGuard } from 'src/common/guards/role.guard';
import { Roles } from 'src/common/decorators/roles-auth.decorator';

interface LikeResponse {
  id: number;
  userId: number;
  articleId: number;
  createdAt: string;
}

@ApiTags('likes')
@Controller('likes')
export class LikesController {
  constructor(private readonly likesService: LikesService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('user', 'admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create new like' })
  create(@Body() createLikeDto: CreateLikeDto): Observable<LikeResponse> {
    return this.likesService.create(createLikeDto);
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('user', 'admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all likes' })
  findAll(): Observable<LikeResponse[]> {
    return this.likesService.findAll();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('user', 'admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get like by ID' })
  findOne(@Param('id', ParseIntPipe) id: number): Observable<LikeResponse> {
    return this.likesService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update like' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateLikeDto: UpdateLikeDto
  ): Observable<LikeResponse> {
    return this.likesService.update(id, updateLikeDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete like' })
  remove(@Param('id', ParseIntPipe) id: number): Observable<LikeResponse> {
    return this.likesService.remove(id);
  }
}
