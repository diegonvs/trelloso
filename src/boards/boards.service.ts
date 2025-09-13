import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Board, BoardDocument } from './schemas/board.schema';

@Injectable()
export class BoardsService {
  constructor(
    @InjectModel(Board.name) private boardModel: Model<BoardDocument>,
  ) {}

  async create(name: string): Promise<Board> {
    const created = new this.boardModel({ name, lists: [] });
    return created.save();
  }

  async findAll(): Promise<Board[]> {
    return this.boardModel.find().populate('lists').exec();
  }

  async findOne(id: string): Promise<Board | null> {
    return this.boardModel.findById(id).populate('lists').exec();
  }
}
