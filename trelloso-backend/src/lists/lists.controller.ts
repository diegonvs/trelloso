import { Controller, Post, Get, Param, Body } from '@nestjs/common';
import { ListsService } from './lists.service';
import { CreateListDto } from './dto/create-list.dto';
import { ApiTags, ApiResponse } from '@nestjs/swagger';
import { ListResponseDto } from './dto/list-reponse.dto';

@ApiTags('lists')
@Controller('lists')
export class ListsController {
  constructor(private readonly listsService: ListsService) {}

  @Post()
  @ApiResponse({
    status: 201,
    description: 'List created',
    type: ListResponseDto,
  })
  create(@Body() createListDto: CreateListDto) {
    return this.listsService.create(createListDto.title, createListDto.boardId);
  }

  @Get('board/:boardId')
  @ApiResponse({
    status: 200,
    description: 'Lists in a board',
    type: [ListResponseDto],
  })
  findByBoard(@Param('boardId') boardId: string) {
    return this.listsService.findByBoard(boardId);
  }
}
