import { useState } from "react";
import { useDispatch } from "react-redux";
import { createBooking } from "../../store/features/booking/bookingThunks";
import { useParams } from "react-router-dom";

export default function ServiceDetails() {

  const { id } = useParams();
  const dispatch = useDispatch();

  const [date, setDate] = useState("");
  const [amount, setAmount] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    dispatch(createBooking({
      serviceId: id,
      date,
      totalAmount: amount
    }));
  };

  return (
    <div>
      <h2>Book Service</h2>

      <form onSubmit={submitHandler}>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <input
          placeholder="Total Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button>Confirm Booking</button>

      </form>
    </div>
  );
}
