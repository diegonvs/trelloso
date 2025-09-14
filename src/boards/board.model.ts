import { Schema, Document, model } from 'mongoose';

export interface Board extends Document {
  name: string;
}

const BoardSchema = new Schema<Board>({
  name: { type: String, required: true },
});

export const BoardModel = model<Board>('Board', BoardSchema);
