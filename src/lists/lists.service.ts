import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { List, ListDocument } from './schemas/lists.schema';
import { CacheService } from '../cache.service';

@Injectable()
export class ListsService {
  constructor(
    @InjectModel(List.name) private listModel: Model<ListDocument>,
    private readonly cacheService: CacheService,
  ) {}

  async create(title: string, boardId: string): Promise<List> {
    return new this.listModel({
      title,
      boardId: new Types.ObjectId(boardId),
    }).save();
  }

  async findByBoard(boardId: string): Promise<List[]> {
    const cacheKey = `lists:board:${boardId}`;
    const cached = await this.cacheService.get<List[]>(cacheKey);
    if (cached) {
      return cached;
    }
    const lists = await this.listModel
      .find({ boardId: new Types.ObjectId(boardId) })
      .exec();
    await this.cacheService.set(cacheKey, lists, 60);
    return lists;
  }
}
