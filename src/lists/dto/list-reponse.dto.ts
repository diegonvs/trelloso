import { ApiProperty } from '@nestjs/swagger';

export class ListResponseDto {
  @ApiProperty()
  _id: string;

  @ApiProperty()
  title: string;

  @ApiProperty()
  boardId: string;
}
