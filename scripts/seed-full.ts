import mongoose from 'mongoose';
import fs from 'fs';
import dotenv from 'dotenv';
import { Board, BoardModel } from '../src/boards/board.model';
import { ListModel, List } from '../src/lists/list.model';
import { CardModel, Card } from '../src/cards/card.model';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/trelloso';

// Configurações
const NUM_BOARDS = 5;
const LISTS_PER_BOARD = 3;
const CARDS_PER_LIST = 10;

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB');

  await CardModel.deleteMany({});
  await ListModel.deleteMany({});
  await BoardModel.deleteMany({});
  console.log('Collections cleared');

  const boards: Board[] = [];
  const lists: List[] = [];
  const cards: Card[] = [];

  // Criar Boards
  for (let i = 1; i <= NUM_BOARDS; i++) {
    const board = await BoardModel.create({ name: `Board ${i}` });
    boards.push(board);
  }

  if (boards.length === 0) throw new Error('No boards were created');

  // Criar Lists
  for (const board of boards) {
    for (let j = 1; j <= LISTS_PER_BOARD; j++) {
      const list = await ListModel.create({
        title: `List ${j} - ${board.name}`,
        boardId: board._id,
      });
      lists.push(list);
    }
  }

  if (lists.length === 0) throw new Error('No lists were created');

  // Criar Cards
  for (const list of lists) {
    for (let k = 1; k <= CARDS_PER_LIST; k++) {
      const card = await CardModel.create({
        title: `Card ${k} - ${list.title}`,
        description: `Description for Card ${k}`,
        listId: list._id,
        position: k - 1,
      });
      cards.push(card);
    }
  }

  if (cards.length === 0) throw new Error('No cards were created');

  // Salvar IDs em arquivo JSON garantindo ObjectId válido
  const seedData = {
    boards: boards.map((b: Board) => b._id),
    lists: lists.map((l: List) => l._id),
    cards: cards.map((c: Card) => c._id),
  };

  // Validação de ObjectIds
  const invalidIds = [
    ...seedData.boards,
    ...seedData.lists,
    ...seedData.cards,
  ].filter((id: string) => !/^[a-f0-9]{24}$/.test(id));

  if (invalidIds.length > 0) {
    throw new Error(`Invalid ObjectIds found: ${invalidIds.join(', ')}`);
  }

  fs.writeFileSync(
    'load-tests/seed-ids.json',
    JSON.stringify(seedData, null, 2),
  );
  console.log('Seed data saved to load-tests/seed-ids.json');

  await mongoose.disconnect();
  console.log('Disconnected from MongoDB');
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
