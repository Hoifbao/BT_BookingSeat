/**
 * Redux/ store
 * Dữ liệu nào lưu ở store
 * + được dùng cho nhiều component (từ 2 component trở đi)
 * + dữ liệu thay đổi trong quá trình sử dụng của user
 *
 * => Danh sách ghế
 */
import data from "./data.json";
// rxslice taih cú pháp createSlice
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  listCart: [],
  listSeat: data,
};

const bookingSeatSlice = createSlice({
  name: "bookingSeatSlice",
  initialState,
  reducers: {
    onSelectSeat: (state, action) => {
      const { seat } = action.payload;
      const index = state.listCart.findIndex(
        (item) => item.soGhe === seat.soGhe,
      );
      if (index === -1) {
        state.listCart.push(seat);
      } else {
        state.listCart.splice(index, 1);
      }
    },
  },
});

export const { onSelectSeat } = bookingSeatSlice.actions;

export default bookingSeatSlice.reducer;
