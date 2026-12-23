import React from "react";
import Seat from "./seat";
import { useSelector } from "react-redux";
/**
 * B1: Lấy danh sách ghế từ store về component
 * B2: Sử lí hiển thị ghế = vòng lặp
 *        Nếu chỉ có số thứ tự => hiển thị dãy thứ tự ở đầu
 *        Ngược lại => hiển thị UI component Seat
 *                    xử lý duyệt từng ghế của 1 hàng
 *                    B2.1: Truyền data chi tiết ghế xuống component Seat
 *
 */
const ListSeat = () => {
  // anfn: tạo nhanh hàm ẩn danh
  // hook (các cái có use... giống useSelector) : khai báo hook bắt buộc ở đầu component
  const listSeat = useSelector((state) => state.bookingSeatSlice.listSeat);
  // nfn : tạo nhanh arrow function
  const renderRowFirst = (list) => {
    return (
      <div key="row-first" className="flex items-center gap-2 mb-2">
        <span className="w-8"></span>
        {list.map((item) => {
          return (
            <span
              key={item.soGhe}
              className="w-12 text-center font-bold text-black"
            >
              {item.soGhe}
            </span>
          );
        })}
      </div>
    );
  };
  const renderRowAToJ = (row) => {
    return (
      <div key={row.hang} className="flex items-center gap-2 mb-2">
        <span className="w-8 font-bold text-center">{row.hang}</span>
        {/* Các ghế của 1 hàng */}
        {row.danhSachGhe.map((seat) => {
          return <Seat key={seat.soGhe} seat={seat} />;
        })}
      </div>
    );
  };
  const renderListSeat = () => {
    // map
    return listSeat.map((row) => {
      if (row.hang == "") {
        // hàng thứ tự 1 2 3 4
        // truyền vào danhSachGhe
        return renderRowFirst(row.danhSachGhe);
      } else {
        // hiển thị danh sách ghế theo mã hàng [A,B,C...]
        // triyeefn toàn bộ mã hàng và danhSachGhe
        return renderRowAToJ(row);
      }
    });
  };
  return <div>{renderListSeat()}</div>;
};

export default ListSeat;
