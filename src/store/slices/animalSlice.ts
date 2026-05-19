import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Animal } from '../../types';

interface AnimalState {
  animals: Animal[];
  selectedAnimal: Animal | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: AnimalState = {
  animals: [],
  selectedAnimal: null,
  isLoading: false,
  error: null,
};

const animalSlice = createSlice({
  name: 'animals',
  initialState,
  reducers: {
    setAnimals: (state, action: PayloadAction<Animal[]>) => {
      state.animals = action.payload;
      state.error = null;
    },
    addAnimal: (state, action: PayloadAction<Animal>) => {
      state.animals.push(action.payload);
    },
    updateAnimal: (state, action: PayloadAction<Animal>) => {
      const index = state.animals.findIndex((a) => a.id === action.payload.id);
      if (index !== -1) {
        state.animals[index] = action.payload;
      }
    },
    deleteAnimal: (state, action: PayloadAction<string>) => {
      state.animals = state.animals.filter((a) => a.id !== action.payload);
    },
    setSelectedAnimal: (state, action: PayloadAction<Animal | null>) => {
      state.selectedAnimal = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.isLoading = false;
    },
  },
});

export const {
  setAnimals,
  addAnimal,
  updateAnimal,
  deleteAnimal,
  setSelectedAnimal,
  setLoading,
  setError,
} = animalSlice.actions;

export default animalSlice.reducer;