import { ApiProperty } from '@nestjs/swagger';

export class CardResponseDto {
  @ApiProperty()
  _id: string;

  @ApiProperty()
  title: string;

  @ApiProperty({ required: false })
  description?: string;

  @ApiProperty()
  listId: string;

  @ApiProperty()
  position: number;
}
