const btn = document.getElementById("btn")!;
const input = document.getElementById("todoin")! as HTMLInputElement;
const form = document.querySelector("#todoform")! as HTMLFormElement;
const list = document.getElementById("todolist")!;

interface Todo {
  text: string;
  completed: boolean;
}

function readTodos(): Todo[] {
  const todosJSON = localStorage.getItem("todos");
  if (todosJSON === null) return [];
  return JSON.parse(todosJSON);
}

const todos: Todo[] = readTodos();
todos.forEach(createTodo);

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function handelSubmit(e: SubmitEvent) {
  e.preventDefault();
  const newTodo: Todo = {
    text: input.value,
    completed: false,
  };

  createTodo(newTodo);
  todos.push(newTodo);
  saveTodos();

  input.value = "";
}

function createTodo(todo: Todo) {
  const newli = document.createElement("li");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = todo.completed;

  checkbox.addEventListener("change", (e) => {
    todo.completed = checkbox.checked;
    saveTodos();
  });

  newli.append(todo.text);
  newli.append(checkbox);
  list.append(newli);
}

form.addEventListener("submit", handelSubmit);
