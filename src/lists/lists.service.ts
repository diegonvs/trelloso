import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { List, ListDocument } from './schemas/lists.schema';

@Injectable()
export class ListsService {
  constructor(@InjectModel(List.name) private listModel: Model<ListDocument>) {}

  async create(title: string, boardId: string): Promise<List> {
    return new this.listModel({
      title,
      boardId: new Types.ObjectId(boardId),
    }).save();
  }

  async findByBoard(boardId: string): Promise<List[]> {
    return this.listModel.find({ boardId: new Types.ObjectId(boardId) }).exec();
  }
}
