import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Card, CardDocument } from './schemas/cards.schema';

@Injectable()
export class CardsService {
  constructor(@InjectModel(Card.name) private cardModel: Model<CardDocument>) {}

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
    return this.cardModel
      .find({ listId: new Types.ObjectId(listId) })
      .sort({ position: 1 })
      .exec();
  }
}
