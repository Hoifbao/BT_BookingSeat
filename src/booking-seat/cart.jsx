import React from "react";
import { useSelector } from "react-redux";

const Cart = () => {
  const listCart = useSelector((state) => state.bookingSeatSlice.listCart);
  const total = listCart.reduce((sum, seat) => sum + seat.gia, 0);

  return (
    <div className="rounded-lg border border-gray-200 p-4">
      <h2 className="mb-4 text-xl font-bold">Ghế đang chọn</h2>
      {listCart.length === 0 && <p>Chưa chọn ghế nào</p>}
      {listCart.map((seat) => (
        <div
          key={seat.soGhe}
          className="flex justify-between border-b border-gray-200 py-2"
        >
          <span>Ghế {seat.soGhe}</span>
          <span>{seat.gia.toLocaleString("vi-VN")} đ</span>
        </div>
      ))}
      <div className="mt-4 flex justify-between font-bold">
        <span>Tổng tiền</span>
        <span>{total.toLocaleString("vi-VN")} đ</span>
      </div>
    </div>
  );
};

export default Cart;
