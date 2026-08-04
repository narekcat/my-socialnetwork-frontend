import * as api from '../api';
import { getIsFetching } from '../reducers';

export const fetchPosts = () => (dispatch, getState) => {
    if (getIsFetching(getState())) {
        return Promise.resolve();
    }

    dispatch({
        type: 'FETCH_POSTS_REQUEST'
    });

    return api.fetchPosts().then(
        response => {
            dispatch({
                type: 'FETCH_POSTS_SUCCESS',
                response
            })
        },
        error => {
            dispatch({
                type: 'FETCH_POSTS_FAILURE',
                message: error.message || 'Something went wrong.'
            })
        }
    );
};

export const addPost = (title, body) => (dispatch) =>
    api.addPost(title, body).then(response => {
        dispatch({
            type: 'ADD_POST_SUCCESS',
            response
        });
    });

export const editPost = (id, title, body) => (dispatch) =>
    api.editPost(id, title, body).then(response => {
        dispatch({
            type: 'EDIT_POST_SUCCESS',
            response
        });
    });

export const deletePost = (id) => (dispatch) =>
    api.deletePost(id).then(response => {
        dispatch({
            type: 'DELETE_POST_SUCCESS',
            response
        });
    });
