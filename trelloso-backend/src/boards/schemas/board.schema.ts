import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type BoardDocument = HydratedDocument<Board>;

@Schema({ timestamps: true })
export class Board {
  @Prop({ type: String, required: true })
  name: string;

  @Prop({ type: [{ type: Types.ObjectId, ref: 'List' }] })
  lists: Types.ObjectId[];
}

export const BoardSchema = SchemaFactory.createForClass(Board);
