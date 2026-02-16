import { useState } from "react";
import { useDispatch } from "react-redux";
import { createService } from "../../store/features/services/serviceThunks";

export default function AddService() {

  const dispatch = useDispatch();

  const [form, setForm] = useState({
    title: "",
    description: "",
    price: ""
  });

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(createService(form));
  };

  return (
    <form onSubmit={submitHandler}>
      <h2>Add Service</h2>

      <input
        placeholder="Title"
        onChange={(e) =>
          setForm({ ...form, title: e.target.value })
        }
      />

      <input
        placeholder="Description"
        onChange={(e) =>
          setForm({ ...form, description: e.target.value })
        }
      />

      <input
        placeholder="Price"
        onChange={(e) =>
          setForm({ ...form, price: e.target.value })
        }
      />

      <button>Add</button>
    </form>
  );
}
