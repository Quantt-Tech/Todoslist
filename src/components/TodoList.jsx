import TodoItem from "./TodoItem";

function TodoList() {
  return (
    <ul>
      <TodoItem initialTitle="Learn React" />
      <TodoItem initialTitle="Learn React" />
      <TodoItem initialTitle="Learn React" />
    </ul>
  );
}

export default TodoList;