import { useDispatch } from "react-redux";
import { fetchToDoData } from "../actions/todoActions";


function ThunkComponent() {
    const dispatch = useDispatch();

    const handleButtonClick = () => {
        dispatch(fetchToDoData()); // thunk
    }
    return ( <button onClick={handleButtonClick}>Загрузить данные TodoList</button> );
}

export default ThunkComponent;