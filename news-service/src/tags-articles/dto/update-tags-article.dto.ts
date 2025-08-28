import { PartialType } from '@nestjs/mapped-types';
import { CreateTagsArticleDto } from './create-tags-article.dto';

export class UpdateTagsArticleDto extends PartialType(CreateTagsArticleDto) {}
