import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  name: '',
};

const testSlice = createSlice({
  name: 'test',
  initialState,
  reducers: {
    changeName(state, action) {
      state.name = action.payload;
    },
  },
});

export const { changeName } = testSlice.actions;

export default testSlice.reducer;
