import { combineReducers } from 'redux';
import posts from './posts';
import isFetching from './isFetching';
import errorMessage from './errorMessage';

export default combineReducers({
    posts,
    isFetching,
    errorMessage
});

export const getIsFetching = (state) => state.isFetching;
