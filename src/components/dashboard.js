// components/Dashboard.js
import '../App.css';

import React, { useEffect, useState } from "react";
import { db, auth } from "../firebase";
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc, query, where } from "firebase/firestore";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);

  const tasksCollection = collection(db, "tasks");

  const fetchTasks = async () => {
    const q = query(tasksCollection, where("userId", "==", auth.currentUser.uid));
    const data = await getDocs(q);
    setTasks(data.docs.map(doc => ({ ...doc.data(), id: doc.id })));
  };

  useEffect(() => { fetchTasks(); }, []);

  const handleAdd = async () => {
    if (!title) return;
    if (editId) {
      await updateDoc(doc(db, "tasks", editId), { title });
      setEditId(null);
    } else {
      await addDoc(tasksCollection, { title, userId: auth.currentUser.uid });
    }
    setTitle("");
    fetchTasks();
  };

  const handleEdit = (task) => {
    setTitle(task.title);
    setEditId(task.id);
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "tasks", id));
    fetchTasks();
  };

  return (
    <div className="p-8 max-w-md mx-auto">
      <h2 className="text-2xl mb-4">Dashboard - Tasks</h2>
      <div className="flex gap-2 mb-4">
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Task Title" className="p-2 border flex-1"/>
        <button onClick={handleAdd} className="bg-green-600 text-white px-4">{editId ? "Update" : "Add"}</button>
      </div>

      <ul>
        {tasks.map(task => (
          <li key={task.id} className="flex justify-between border p-2 mb-2">
            {task.title}
            <div className="flex gap-2">
              <button onClick={() => handleEdit(task)} className="bg-yellow-400 px-2">Edit</button>
              <button onClick={() => handleDelete(task.id)} className="bg-red-600 text-white px-2">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;
