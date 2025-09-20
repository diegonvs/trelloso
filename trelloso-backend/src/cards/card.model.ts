import { Schema, Document, model, Types } from 'mongoose';

export interface Card extends Document {
  title: string;
  description?: string;
  listId: Types.ObjectId;
  position: number;
}

const CardSchema = new Schema<Card>({
  title: { type: String, required: true },
  description: { type: String },
  listId: { type: Schema.Types.ObjectId, ref: 'List', required: true },
  position: { type: Number, required: true },
});

export const CardModel = model<Card>('Card', CardSchema);
