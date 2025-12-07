import { ADD_TODO, TOGGLE_TODO, DELETE_TODO, FETCH_TODO_START, FETCH_TODO_SUCCESS, FETCH_TODO_FAILURE } from "../actions/todoActions";

const initialState = [

];

// Редьюсер для обработки действий с задачами
const todoReducer = (state = initialState, action) => {
    switch (action.type) {
        case ADD_TODO:
            // Добавляем новую задачу в список
            return [...state, { id: Date.now(), text: action.payload.text, completed: false }];
        case TOGGLE_TODO:
            // Изменяем статус задачи
            return state.map((todo) =>
                todo.id === action.payload.id ? { ...todo, completed: !todo.completed } : todo
            );
        case DELETE_TODO:
            return state.filter((todo) => todo.id !== action.payload.id);
        case FETCH_TODO_START:
            return {
                ...state,
                error: null,
            };
        case FETCH_TODO_SUCCESS:
            return {
                ...state,
                todos: action.payload,
            };
        case FETCH_TODO_FAILURE:
            return {
                ...state,
                todos: action.error,
            };

        default:
            return state;
    }
};

export default todoReducer;
