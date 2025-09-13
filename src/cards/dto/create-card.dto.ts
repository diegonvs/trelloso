import { IsString, MinLength, IsOptional, IsInt, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCardDto {
  @ApiProperty({ example: 'Task 1', description: 'Title of the card' })
  @IsString()
  @MinLength(1)
  title: string;

  @ApiProperty({ example: 'Optional description', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: '64f1...', description: 'ID of the parent list' })
  @IsString()
  listId: string;

  @ApiProperty({ example: 1, description: 'Position in the list' })
  @IsInt()
  @Min(0)
  position: number;
}
