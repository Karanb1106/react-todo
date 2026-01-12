import React, { useEffect, useState } from "react";
import "./style.css";
import Navbar from "./components/Navbar";
import { v4 as uuidv4 } from "uuid";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

const App = () => {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [showFinished, setShowFinished] = useState(true);

  useEffect(() => {
    let todoString = localStorage.getItem("todos");
    if (todoString) {
      let todos = JSON.parse(localStorage.getItem("todos"));
      setTodos(todos);
    }
  }, []);

  const SaveToLS = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
  };

  const toggleFinished = () => {
    setShowFinished(!showFinished);
  };

  const handleEdit = (e, id) => {
    let t = todos.filter((i) => i.id === id);
    setTodo(t[0].todo);
    let newTodos = todos.filter((item) => {
      return item.id !== id;
    });
    setTodos(newTodos);
    SaveToLS();
  };

  const handleDelete = (e, id) => {
    let newTodos = todos.filter((item) => {
      return item.id !== id;
    });
    setTodos(newTodos);
    SaveToLS();
  };
  const handleAdd = () => {
    // unique id --> uuid
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }]);
    setTodo("");
    SaveToLS();
  };

  const handleChange = (e) => {
    setTodo(e.target.value);
  };

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex((item) => {
      return item.id === id;
    });

    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos);
    SaveToLS();
  };

  return (
    <>
      <Navbar />
      <div className="md:container mx-3  md:mx-auto my-5 rounded-xl p-5 bg-blue-300 min-h-[80vh] text-black md:w-[40%]">
        <h1 className="font-bold text-center text-2xl">
          TODOS - Manage yout todos at one place
        </h1>
        <div className="addTodo my-5 flex flex-col gap-4">
          <h2 className="text-2xl font-bold">Add a Todo</h2>
          <div className="flex">
            <input
              onChange={handleChange}
              value={todo}
              type="text"
              placeholder="Enter todo item"
              className="text-black bg-white py-1 outline-none p-4 w-full rounded-full"
            />
            <button
              className="font-bold bg-blue-900 rounded-2xl px-6 py-2 text-white  cursor-pointer hover:bg-blue-800 disabled:bg-blue-900 mx-2"
              onClick={handleAdd}
              disabled={todo.length < 3}
            >
              Save
            </button>
          </div>
        </div>
        <input
          onChange={toggleFinished}
          type="checkbox"
          checked={showFinished}
        />{" "}
        Show Finished
        <hr className="my-3 h-1 opacity-30"/>
        <h2 className="font-bold text-2xl my-5">Your Todo</h2>
        <div className="todos pl-2">
          {todos.length === 0 && (
            <div className="m-10 text-center font-bold text-2xl">
              No Todos to display
            </div>
          )}
          {todos.map((item) => {
            return (
              (showFinished || !item.isCompleted) && (
                <div
                  key={item.id}
                  className="todo flex justify-between my-2 items-center"
                >
                  <div className="flex gap-3">
                    <input
                      name={item.id}
                      onChange={handleCheckbox}
                      type="checkbox"
                      checked={item.isCompleted}
                      id=""
                      className="mr-5"
                    />
                    <div className={item.isCompleted ? "line-through" : ""}>
                      {item.todo}
                    </div>
                  </div>
                  <div className="buttons flex justify-between">
                    <button
                      className="font-bold bg-blue-900 rounded-md px-4 py-2 text-white m-2 cursor-pointer hover:bg-blue-800"
                      onClick={(e) => handleEdit(e, item.id)}
                    >
                      <FaEdit />
                    </button>
                    <button
                      className="font-bold bg-blue-900 rounded-md px-4 py-2 text-white m-2 cursor-pointer hover:bg-blue-800"
                      onClick={(e) => {
                        handleDelete(e, item.id);
                      }}
                    >
                      <MdDelete />
                    </button>
                  </div>
                </div>
              )
            );
          })}
        </div>
      </div>
    </>
  );
};

export default App;
