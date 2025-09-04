import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { useEffect, useState } from "react";

const API = "http://localhost:4000";

function App() {
  const [form, setForm] = useState({ name: "", age: "", email: "", phone: "", department: "", address: "", year: "" });
  const [people, setPeople] = useState([]);
  const [editingId, setEditingId] = useState(null);

  // Load students from backend
  async function load() {
    const res = await axios.get(`${API}/`);
    setPeople(res.data);
  }

  useEffect(() => {
    load();
  }, []);

  // Create or Update student
  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.age || !form.email || !form.phone || !form.department || !form.address || !form.year) {
      return alert("Please fill all fields");
    }

    if (editingId) {
      // Update
      const res = await axios.put(`${API}/${editingId}`, {
        name: form.name,
        age: Number(form.age),
        email: form.email,
        phone: Number(form.phone),
        department: form.department,
        address: form.address,
        year: Number(form.year),
      });
      setPeople(people.map((p) => (p._id === editingId ? res.data : p)));
      setEditingId(null);
    } else {
      // Create
      const res = await axios.post(`${API}/`, {
        name: form.name,
        age: Number(form.age),
        email: form.email,
        phone: form.phone,
        department: form.department,
        address: form.address,
        year: Number(form.year),
      });
      setPeople([...people, res.data]);
    }

    setForm({ name: "", age: "", email: "", phone: "", department: "", address: "", year: "" });
  }

  // Delete student
  async function deleteStudent(id) {
    if (!window.confirm("Are you sure you want to delete this student?")) return;
    await axios.delete(`${API}/${id}`);
    setPeople(people.filter((p) => p._id !== id));
  }

  // Edit student (prefill form)
  function editStudent(student) {
    setForm({
      name: student.name,
      age: student.age,
      email: student.email,
      phone: student.phone,
      department: student.department,
      address: student.address,
      year: student.year,
    });
    setEditingId(student._id);
  }

  return (
    <div className="container mt-5">
      {/* Add/Edit Form */}
      <div className="row justify-content-center">
        <div className="col-md-6">
          <h2 className="text-center mb-4">BIT Students</h2>
          <hr />
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Enter Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>
            <div className="mb-3">
              <input
                type="number"
                className="form-control"
                placeholder="Enter Age"
                value={form.age}
                onChange={(e) => setForm({ ...form, age: e.target.value })}
                required
              />
            </div>
            <div className="mb-3">
              <input
                type="email"
                className="form-control"
                placeholder="Enter Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
            <div className="mb-3">
              <input
                type="number"
                className="form-control"
                placeholder="Enter Phone"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                required
              />
            </div>
            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Enter Department"
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                required
              />
            </div><div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Enter Address"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                required
              />
            </div><div className="mb-3">
              <input
                type="number"
                className="form-control"
                placeholder="Enter Year"
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary w-100">
              {editingId ? "Update Student" : "Create Student"}
            </button>
          </form>
        </div>
      </div>

      {/* Students List */}
      <div className="row mt-5">
        <div className="col">
          <h3 className="mb-3">Students List</h3>
          {people.length === 0 ? (
            <p>No Students found.</p>
          ) : (
            <table className="table table-bordered table-striped">
              <thead className="table-dark">
                <tr>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Department</th>
                  <th>Address</th>
                  <th>Year</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {people.map((p) => (
                  <tr key={p._id}>
                    <td>{p.name}</td>
                    <td>{p.age}</td>
                    <td>{p.email}</td>
                    <td>{p.phone}</td>
                    <td>{p.department}</td>
                    <td>{p.address}</td>
                    <td>{p.year}</td>
                    <td>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => editStudent(p)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteStudent(p._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;