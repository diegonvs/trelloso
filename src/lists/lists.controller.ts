import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { ListsService } from './lists.service';

@Controller('lists')
export class ListsController {
  constructor(private readonly listsService: ListsService) {}

  @Post()
  async create(@Body('title') title: string, @Body('boardId') boardId: string) {
    return this.listsService.create(title, boardId);
  }

  @Get('board/:boardId')
  async findByBoard(@Param('boardId') boardId: string) {
    return this.listsService.findByBoard(boardId);
  }
}
