import React from "react";
import ListSeat from "./list-seat";
import Cart from "./cart";

// rafce: tạo nhanh function component
const BookingSeat = () => {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">BookingSeat</h1>
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-8">
          <ListSeat />
        </div>
        <div className="col-span-4">
          <Cart />
        </div>
      </div>
    </div>
  );
};

export default BookingSeat;
