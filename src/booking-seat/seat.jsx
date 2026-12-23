import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { onSelectSeat } from "./slice";
const Seat = ({ seat }) => {
  // tạo 1 biến trạng thái ghế đang được chọn {true: đang chọn, false: chưa chọn}
  // trạng thái chọn ghế sẽ chưa cần lưu ở store mà chỉ cần hiển thị cho user thấy sử dụng state thông thường
  // setSelected(!selected) xử lí khi nhấn ghế lần 1 thì chọn ghế => true , và khi nhấn ghế lần 2 đổi ngược lại từ true sang false
  const [selected, setSelected] = useState(false);
  const dispath = useDispatch();
  // user click vào component nào thì thường
  const handleSelected = () => {
    setSelected(!selected);
    dispath(
      onSelectSeat({
        seat: seat,
      }),
    );
  };

  return (
    <button
      type="button"
      disabled={seat.daDat}
      className={`${
        seat.daDat
          ? "bg-red-500 text-white cursor-not-allowed"
          : selected
            ? "bg-green-500 text-white"
            : "bg-gray-200 hover:bg-green-300"
      } w-12 h-10 text-sm font-medium border border-default-medium rounded flex items-center justify-center`}
      onClick={() => {
        handleSelected();
      }}
    >
      {seat.soGhe}
    </button>
  );
};

export default Seat;
