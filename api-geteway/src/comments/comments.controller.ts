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
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { Observable } from 'rxjs';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/common/guards/user.guard';
import { RolesGuard } from 'src/common/guards/role.guard';
import { Roles } from 'src/common/decorators/roles-auth.decorator';

interface CommentResponse {
  id: number;
  content: string;
  articleId: number;
  authorId: number;
  createdAt: string;
}

@ApiTags('comments')
@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Post()
  // @UseGuards(JwtAuthGuard, RolesGuard)
  // @Roles('user', 'admin')
  // @ApiBearerAuth()
  @ApiOperation({ summary: 'Create new comment' })
  create(@Body() createCommentDto: CreateCommentDto): Observable<CommentResponse> {
    return this.commentsService.create(createCommentDto);
  }

  @Get()
  // @UseGuards(JwtAuthGuard, RolesGuard)
  // @Roles('user', 'admin')
  // @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all comments' })
  findAll(): Observable<CommentResponse[]> {
    return this.commentsService.findAll();
  }

  @Get(':id')
  // @UseGuards(JwtAuthGuard, RolesGuard)
  // @Roles('user', 'admin')
  // @ApiBearerAuth()
  @ApiOperation({ summary: 'Get comment by ID' })
  findOne(@Param('id', ParseIntPipe) id: number): Observable<CommentResponse> {
    return this.commentsService.findOne(id);
  }

  @Patch(':id')
  // @UseGuards(JwtAuthGuard, RolesGuard)
  // @Roles('admin')
  // @ApiBearerAuth()
  @ApiOperation({ summary: 'Update comment' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCommentDto: UpdateCommentDto
  ): Observable<CommentResponse> {
    return this.commentsService.update(id, updateCommentDto);
  }

  @Delete(':id')
  // @UseGuards(JwtAuthGuard, RolesGuard)
  // @Roles('admin')
  // @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete comment' })
  remove(@Param('id', ParseIntPipe) id: number): Observable<CommentResponse> {
    return this.commentsService.remove(id);
  }
}
