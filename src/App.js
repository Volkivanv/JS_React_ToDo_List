import logo from "./logo.svg";
import "./App.css";
import React from "react";
import { FilterProvider } from "./contexts/FilterContext";
import TodoFilter from "./components/TodoFilter";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";
import GetUsers from "./components/GetUsers";
import ThunkComponent from "./components/ThunkEx4";

function App() {
    // При загрузке приложения, пользователь видит три основных компонента: список задач (TodoList), поле для добавления новой задачи (AddTodo) и фильтр для выбора видимых задач (TodoFilter).

    // В TodoList, пользователь видит все текущие задачи. Задачи могут быть отмечены как выполненные или не выполненные. Пользователь может также удалить задачу из списка.

    // В AddTodo, пользователь может ввести текст новой задачи и добавить ее в список нажатием кнопки.

    // В TodoFilter, пользователь может фильтровать задачи на три категории: все, выполненные и невыполненные.

    // Все действия пользователя приводят к отправке действий в хранилище Redux через функции-действия, определенные в файле todoActons.js.

    // Редуктор в файле todosReducer.js слушает действия и обновляет состояние в соответствии с этими действиями.

    // Компоненты реагируют на изменение состояния и обновляют отображение соответствующим образом.

    // Контекст фильтра (в файле FilterContext.js) предоставляет возможность изменять фильтр и получать его значение в любом компоненте, который его использует.

    // Компонент высшего порядка withFilter.js оборачивает TodoList, предоставляет ему функциональность фильтрации задач в соответствии с выбранным фильтром

    // Хранилище Redux создается в файле store.js и передается в компонент Provider в файле index.js

    return (
        <FilterProvider>
            <AddTodo />
            <TodoList />
            <TodoFilter />
            <GetUsers />
            <ThunkComponent/>
        </FilterProvider>
    );
}

export default App;
