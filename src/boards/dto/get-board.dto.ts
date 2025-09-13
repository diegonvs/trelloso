import { ApiProperty } from '@nestjs/swagger';

export class BoardResponseDto {
  @ApiProperty()
  _id: string;

  @ApiProperty()
  name: string;

  @ApiProperty({ type: [String], description: 'Array of list IDs' })
  lists: string[];
}
