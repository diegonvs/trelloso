import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Board, BoardDocument } from './schemas/board.schema';
import { CacheService } from '../cache.service';

@Injectable()
export class BoardsService {
  constructor(
    @InjectModel(Board.name) private boardModel: Model<BoardDocument>,
    private readonly cacheService: CacheService,
  ) {}

  async create(name: string): Promise<Board> {
    const created = new this.boardModel({ name, lists: [] });
    return created.save();
  }

  async findAll(): Promise<Board[]> {
    const cacheKey = 'boards:all';
    const cached = await this.cacheService.get<Board[]>(cacheKey);
    if (cached) {
      return cached;
    }
    const boards = await this.boardModel.find().populate('lists').exec();
    await this.cacheService.set(cacheKey, boards, 60);
    return boards;
  }

  async findOne(id: string): Promise<Board | null> {
    return this.boardModel.findById(id).populate('lists').exec();
  }
}
