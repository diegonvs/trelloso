import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Card, CardDocument } from './schemas/cards.schema';
import { CacheService } from '../cache.service';

@Injectable()
export class CardsService {
  constructor(
    @InjectModel(Card.name) private cardModel: Model<CardDocument>,
    private readonly cacheService: CacheService,
  ) {}

  async create(
    title: string,
    listId: string,
    position: number,
    description?: string,
  ): Promise<Card> {
    return new this.cardModel({
      title,
      listId: new Types.ObjectId(listId),
      position,
      description,
    }).save();
  }

  async findByList(listId: string): Promise<Card[]> {
    const cacheKey = `cards:list:${listId}`;
    const cached = await this.cacheService.get<Card[]>(cacheKey);
    if (cached) {
      return cached;
    }
    const cards = await this.cardModel
      .find({ listId: new Types.ObjectId(listId) })
      .sort({ position: 1 })
      .exec();
    await this.cacheService.set(cacheKey, cards, 60);
    return cards;
  }
}
