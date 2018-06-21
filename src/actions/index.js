import { v4 } from 'uuid';

export const addPost = (title, body) => ({
    type: 'ADD_POST',
    id: v4(),
    title,
    body
});

export const editPost = (id, title, body) => ({
    type: 'EDIT_POST',
    id,
    title,
    body
});

export const deletePost = (id) => ({
    type: 'DELETE_POST',
    id
});
