"use strict";
const btn = document.getElementById("btn");
const input = document.getElementById("todoin");
const form = document.querySelector("#todoform");
const list = document.getElementById("todolist");
function readTodos() {
  const todosJSON = localStorage.getItem("todos");
  if (todosJSON === null) return [];
  return JSON.parse(todosJSON);
}
const todos = readTodos();
todos.forEach(createTodo);
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}
function handelSubmit(e) {
  e.preventDefault();
  const newTodo = {
    text: input.value,
    completed: false,
  };
  createTodo(newTodo);
  todos.push(newTodo);
  saveTodos();
  input.value = "";
}
function createTodo(todo) {
  const newli = document.createElement("li");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = todo.completed;
  checkbox.addEventListener("change", (e) => {
    console.log("CHANGE FIRED", checkbox.checked);
    todo.completed = checkbox.checked;
    saveTodos();
  });
  newli.append(todo.text);
  newli.append(checkbox);
  list.append(newli);
}
form.addEventListener("submit", handelSubmit);
