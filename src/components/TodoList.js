import React, { useContext } from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleTodo, deleteTodo } from "../actions/todoActions";
import { FilterContext } from "../contexts/FilterContext";
import withFilter from "../hoc/withFilter";

const TodoList = () => {
    //Получаем список задач из Redux хранилища
    const todos = useSelector((state) => state.todos.todos);
    const dispatch = useDispatch();
    const { filter } = useContext(FilterContext);

    //Применяем фильтр к задачам
    const filteredTodos = withFilter(todos, filter);

    const handleToggleTodo = (id) => {
        // Отправляем действие для изменения статуса задачи
        dispatch(toggleTodo(id));
    };

    const handleDeleteTodo = (id) => {
        // Отправляем действие для изменения статуса задачи
        dispatch(deleteTodo(id));
    };
    return (
       
        <>
            <ul>

                {filteredTodos.map((todo) => (
                    <li
                        key={todo.id}
                        onClick={() => handleToggleTodo(todo.id)}
                        style={{ textDecoration: todo.completed ? "line-through" : "none" }}
                    >
                        <input type="checkbox"></input>
                        {todo.text}
                        <button onClick={() => handleDeleteTodo(todo.id)}>Удалить</button>
                    </li>
                ))}
            </ul>
        </>
    );
};

export default TodoList;
