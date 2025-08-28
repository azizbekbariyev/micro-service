import { PartialType } from '@nestjs/swagger';
import { CreateTagsArticleDto } from './create-tags-article.dto';

export class UpdateTagsArticleDto extends PartialType(CreateTagsArticleDto) {}
