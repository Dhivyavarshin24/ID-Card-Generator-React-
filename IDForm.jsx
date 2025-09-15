import React, { useState } from "react";

function IDForm({ setEmployee }) {
  const [form, setForm] = useState({
    name: "",
    empId: "",
    department: "",
    role: "",
    photo: ""
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "photo" && files[0]) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm((prev) => ({ ...prev, photo: reader.result }));
      };
      reader.readAsDataURL(files[0]);
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setEmployee(form);
  };

  return (
    <form className="id-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Employee Name"
        value={form.name}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="empId"
        placeholder="Employee ID"
        value={form.empId}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="department"
        placeholder="Department"
        value={form.department}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="role"
        placeholder="Role"
        value={form.role}
        onChange={handleChange}
        required
      />
      <input type="file" name="photo" accept="image/*" onChange={handleChange} required />
      <button type="submit">Generate ID Card</button>
    </form>
  );
}

export default IDForm;