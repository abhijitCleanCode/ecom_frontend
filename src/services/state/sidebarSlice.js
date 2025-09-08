import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isOpen: true,
}

const sidebarSlice = createSlice({
  name: "sidebar", // name of the slice used by redux toolkit
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.isOpen = !state.isOpen;
    },
    setOpen: (state, action) => {
      state.isOpen = action.payload;
    },
  },
});

export const { toggleSidebar, setOpen } = sidebarSlice.actions;
export default sidebarSlice.reducer;
