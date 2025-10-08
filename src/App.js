// App.js
import { useEffect, useId, useState } from "react";
import "./App.css";
import {
  fetchAllUsers,
  getUserById,
  createUser,
  updateUserById,
  deleteUserById,
} from "./Service/ApiService";

function App() {
  const [FormData, setFormData] = useState({
    FullName: "",
    Email: "",
    UserName: "",
    Password: "",
    ConfirmPassword: "",
    agree: false,
  });
  const [Erro, setError] = useState({});
  const [users, setUsers] = useState([]);
  const [editingUserId, setEditingUserId] = useState(null);

  useEffect(() => {
    loadUsers();
    console.log(users,'users');
    
  }, []);

  const loadUsers = async () => {
    try {
      const res = await fetchAllUsers();
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...FormData, [name]: type === "checkbox" ? checked : value });
  };

  const Validate = () => {
    const err = {};
    if (!FormData.FullName) err.FullName = "Please Enter your FullName";
    if (!FormData.Email) err.Email = "Please Enter valid Email";
    else if (!/\S+@\S+\.\S+/.test(FormData.Email)) err.Email = "Invalid Email format";
    if (!FormData.UserName) err.UserName = "Please Enter your UserName";
    if (FormData.Password.length < 6) err.Password = "Password min 6 chars";
    if (FormData.Password !== FormData.ConfirmPassword) err.ConfirmPassword = "Password mismatch";
    if (!FormData.agree) err.agree = "Please Accept terms";

    setError(err);
    return Object.keys(err).length === 0;
  };

  const resetField = () => {
    setFormData({
      FullName: "",
      Email: "",
      UserName: "",
      Password: "",
      ConfirmPassword: "",
      agree: false,
    });
    setError({});
    setEditingUserId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!Validate()) return;

    // Match backend property names
    const userData = {
      useId: editingUserId ? editingUserId : 0,
      useFullName: FormData.FullName,
      useEmail: FormData.Email,
      useUserName: FormData.UserName,
      UsePassword: FormData.Password
    };

    try {
      if (editingUserId !== null) {
        await updateUserById(userData);
        alert("User updated successfully!");
      } else {
        await createUser(userData);
        alert("User created successfully!");
      }
      resetField();
      loadUsers();
    } catch (err) {
      console.error("Error saving user:", err);
      alert("Failed to save user! Check console for details.");
    }
  };

  const handleEdit = async (useId) => {
    try {
      const res = await getUserById(useId);
      setFormData({
        FullName: res.data.useFullName,
        Email: res.data.useEmail,
        UserName: res.data.useUserName,
        Password: "",
        ConfirmPassword: "",
        agree: true,
      });
      console.log(FormData,'formdata');
      
      setEditingUserId(useId);
    } catch (err) {
      console.error("Error fetching user:", err);
      alert("Failed to fetch user!");
    }
  };

  const handleDelete = async (useId) => {
    debugger
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await deleteUserById(useId);
        alert("User deleted successfully!");
        loadUsers();
      } catch (err) {
        console.error("Error deleting user:", err);
        alert("Failed to delete user!");
      }
    }
  };

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-6">
          <h1 className="mb-4">{editingUserId ? "Edit User" : "Sign Up"}</h1>
          <form onSubmit={handleSubmit}>
            <input type="text" name="FullName" placeholder="FullName" className="form-control mb-3" value={FormData.FullName} onChange={handleChange} />
            {Erro.FullName && <div className="text-danger">{Erro.FullName}</div>}

            <input type="email" name="Email" placeholder="Email" className="form-control mb-3" value={FormData.Email} onChange={handleChange} />
            {Erro.Email && <div className="text-danger">{Erro.Email}</div>}

            <input type="text" name="UserName" placeholder="UserName" className="form-control mb-3" value={FormData.UserName} onChange={handleChange} />
            {Erro.UserName && <div className="text-danger">{Erro.UserName}</div>}

            <input type="password" name="Password" placeholder="Password" className="form-control mb-3" value={FormData.Password} onChange={handleChange} />
            {Erro.Password && <div className="text-danger">{Erro.Password}</div>}

            <input type="password" name="ConfirmPassword" placeholder="Confirm Password" className="form-control mb-3" value={FormData.ConfirmPassword} onChange={handleChange} />
            {Erro.ConfirmPassword && <div className="text-danger">{Erro.ConfirmPassword}</div>}

            <div className="form-check mb-3">
              <input type="checkbox" className="form-check-input" name="agree" checked={FormData.agree} onChange={handleChange} id="agree" />
              <label htmlFor="agree" className="form-check-label">I agree to the terms</label>
              {Erro.agree && <div className="text-danger">{Erro.agree}</div>}
            </div>

            <button type="submit" className="btn btn-primary w-100">{editingUserId ? "Update" : "Submit"}</button>
          </form>
        </div>

        <div className="col-md-6">
          <h2 className="mb-4">All Users</h2>
          <ul className="list-group">
            {users.length ? users.map((u, index) => (
              <li key={u.useId || index} className="list-group-item d-flex justify-content-between align-items-center">
                {u.useFullName} ({u.useEmail})
                <div>
                  <button className="btn btn-warning btn-sm me-2" onClick={() => handleEdit(u.useId)}>Edit</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(u.useId)}>Delete</button>
                </div>
              </li>
            )) : <li className="list-group-item">No users added yet.</li>}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
