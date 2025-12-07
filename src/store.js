// Хранилище - это объект, который содержит состояние приложения и представляет методы для его изменения

import { configureStore } from '@reduxjs/toolkit';
import todoReducer from './reducers/todoReducer';
import loggerMiddleware from "./middlewares/loggerMiddleware";
import createSagaMiddleware from 'redux-saga'
import usersSaga from './sagas/usersSaga'
import usersReducer from './reducers/usersReducer'
import { thunk } from "redux-thunk";

const sagaMiddleware = createSagaMiddleware()

// Настройка Redux хранилища с использованием goodsReducer
export const store = configureStore({
    reducer: {
        todos: todoReducer,
        users: usersReducer,
    },

    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoreActions: ["persist/PERSIST"], //Игнорируем действие 'persist/PERSIST', так как оно не сериализуемо.
            },
        }).concat(loggerMiddleware
            , sagaMiddleware
        ),
});

sagaMiddleware.run(usersSaga);

export default store;