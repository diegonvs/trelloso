import { Schema, Document, model, Types } from 'mongoose';

export interface List extends Document {
  title: string;
  boardId: Types.ObjectId;
}

const ListSchema = new Schema<List>({
  title: { type: String, required: true },
  boardId: { type: Schema.Types.ObjectId, ref: 'Board', required: true },
});

export const ListModel = model<List>('List', ListSchema);
