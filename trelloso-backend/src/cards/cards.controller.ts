import { Controller, Post, Get, Param, Body } from '@nestjs/common';
import { CardsService } from './cards.service';
import { CreateCardDto } from './dto/create-card.dto';
import { ApiTags, ApiResponse } from '@nestjs/swagger';
import { CardResponseDto } from './dto/card-response.dto';

@ApiTags('cards')
@Controller('cards')
export class CardsController {
  constructor(private readonly cardsService: CardsService) {}

  @Post()
  @ApiResponse({
    status: 201,
    description: 'Card created',
    type: CardResponseDto,
  })
  create(@Body() createCardDto: CreateCardDto) {
    return this.cardsService.create(
      createCardDto.title,
      createCardDto.listId,
      createCardDto.position,
      createCardDto.description,
    );
  }

  @Get('list/:listId')
  @ApiResponse({
    status: 200,
    description: 'Cards in a list',
    type: [CardResponseDto],
  })
  findByList(@Param('listId') listId: string) {
    return this.cardsService.findByList(listId);
  }
}
