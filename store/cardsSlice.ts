import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type Card = {
  id: string;
  title: string;
  description: string;
};

type CardsState = {
  cards: Card[];
};

const initialState: CardsState = {
  cards: [
    { id: '1', title: 'Welcome Card', description: 'This is a sample welcome card.' },
    { id: '2', title: 'Todo Card', description: 'Add tasks and track progress.' },
    { id: '3', title: 'Profile Card', description: 'User profile information preview.' },
    { id: '4', title: 'Stats Card', description: 'Quick overview of app stats.' },
  ],
};

const cardsSlice = createSlice({
  name: 'cards',
  initialState,
  reducers: {
    addCard(state, action: PayloadAction<Card>) {
      state.cards.push(action.payload);
    },
    removeCard(state, action: PayloadAction<string>) {
      state.cards = state.cards.filter((c) => c.id !== action.payload);
    },
    setCards(state, action: PayloadAction<Card[]>) {
      state.cards = action.payload;
    },
  },
});

export const { addCard, removeCard, setCards } = cardsSlice.actions;

export default cardsSlice.reducer;
