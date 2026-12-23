import { useEffect } from "react";
import { initFlowbite } from "flowbite";
import BookingSeat from "./booking-seat";

export default function App() {
  useEffect(() => {
    initFlowbite();
  }, []);

  return <BookingSeat />;
}
