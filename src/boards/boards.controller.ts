import { Controller, Post, Get, Param, Body } from '@nestjs/common';
import { BoardsService } from './boards.service';
import { CreateBoardDto } from './dto/create-board.dto';
import { ApiTags, ApiResponse } from '@nestjs/swagger';
import { BoardResponseDto } from './dto/get-board.dto';

@ApiTags('boards')
@Controller('boards')
export class BoardsController {
  constructor(private readonly boardsService: BoardsService) {}

  @Post()
  @ApiResponse({
    status: 201,
    description: 'Board created',
    type: BoardResponseDto,
  })
  create(@Body() createBoardDto: CreateBoardDto) {
    return this.boardsService.create(createBoardDto.name);
  }

  @Get()
  @ApiResponse({
    status: 200,
    description: 'List of boards',
    type: [BoardResponseDto],
  })
  findAll() {
    return this.boardsService.findAll();
  }

  @Get(':id')
  @ApiResponse({
    status: 200,
    description: 'Single board',
    type: BoardResponseDto,
  })
  findOne(@Param('id') id: string) {
    return this.boardsService.findOne(id);
  }
}
