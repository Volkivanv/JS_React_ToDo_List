
import {  call, put, takeEvery, takeLatest } from "redux-saga/effects";
import fetchUsersApi from "../components/fetchUsersApi";


function* fetchUsers() {
    try{
        const users = yield call(fetchUsersApi);
        yield put({ type: 'FETCH_USERS_SUCCESS', payload: users });
    } catch (error) {
        yield put({ type: 'FETCH_USERS_FAILURE', error});
    }
}

function* usersSaga() {
    yield takeEvery("FETCH_USERS_REQUEST", fetchUsers);
}
export default usersSaga;