import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateArticleDto {
  @ApiProperty({ description: '标题', maxLength: 100 })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  title: string;

  @ApiProperty({ description: '内容' })
  @IsString()
  @IsNotEmpty()
  content: string;
  @ApiProperty({ description: '作者', maxLength: 50 })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  author: string;
}
