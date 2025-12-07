import { initialTodos } from "./tasks";

//Константы для типов действий
export const ADD_TODO = "ADD_TODO";
export const TOGGLE_TODO = "TOGGLE_TODO";
export const DELETE_TODO = "DELETE_TODO";
export const FETCH_TODO_START = "FETCH_TODO_START";
export const FETCH_TODO_SUCCESS = "FETCH_TODO_SUCCESS";
export const FETCH_TODO_FAILURE = "FETCH_TODO_FAILURE";

//Создание задачи
export const addTodo = (text) => ({
    type: ADD_TODO, //Тип действия
    payload: { text }, // Полезная нагрузка действия
});

//Изменение статуса задачи (выполнено/не выполнено)
export const toggleTodo = (id) => ({
    type: TOGGLE_TODO,
    payload: { id },
});
//Удаление задачи
export const deleteTodo = (id) => ({
    type: DELETE_TODO,
    payload: { id },
});

export const fetchToDoData = () => async dispatch => {
    dispatch({ type: 'FETCH_TODO_START' });
    try {

        // const response = await fetch('./tasks.JSON');
       // const toDoData = await response.json();

        setTimeout(() => {
            const toDoData = initialTodos;
            console.log(toDoData);
            dispatch({type: 'FETCH_TODO_SUCCESS', payload: toDoData});
        }, 4000)

  
    } catch (error) {
        dispatch({type: 'FETCH_TODO_FAILURE', payload: error.message });
    }
};
