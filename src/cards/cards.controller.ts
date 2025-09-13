import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { CardsService } from './cards.service';

@Controller('cards')
export class CardsController {
  constructor(private readonly cardsService: CardsService) {}

  @Post()
  async create(
    @Body('title') title: string,
    @Body('listId') listId: string,
    @Body('position') position: number,
    @Body('description') description?: string,
  ) {
    return this.cardsService.create(title, listId, position, description);
  }

  @Get('list/:listId')
  async findByList(@Param('listId') listId: string) {
    return this.cardsService.findByList(listId);
  }
}
