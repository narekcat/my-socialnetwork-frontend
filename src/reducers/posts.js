const posts = (state = [], action) => {
    switch (action.type) {
        case 'FETCH_POSTS_SUCCESS':
            return action.response;
        case 'ADD_POST_SUCCESS':
            return [ ...state, action.response ];
        case 'EDIT_POST_SUCCESS':
            return state.map(post =>
                (post.id === action.id)
                    ? {
                        ...post,
                        title: action.response.title,
                        body: action.response.body
                    }
                    : post
            );
        case 'DELETE_POST_SUCCESS':
            return state.filter(post => post.id !== action.response.id);
        default:
            return state;
    }
}

export default posts;