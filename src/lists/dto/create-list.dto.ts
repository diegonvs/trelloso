import { IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateListDto {
  @ApiProperty({ example: 'To Do', description: 'Title of the list' })
  @IsString()
  @MinLength(1)
  title: string;

  @ApiProperty({ example: '64f0...', description: 'ID of the parent board' })
  @IsString()
  boardId: string;
}
