const posts = (state = [], action) => {
    switch(action.type) {
        case 'ADD_POST':
            return [
                ...state,
                {
                    id: action.id,
                    title: action.title,
                    body: action.body
                }
            ]
        case 'EDIT_POST':
            return state.map(post => 
                (post.id === action.id)
                ? {
                    ...post,
                    title: action.title,
                    body: action.body
                }
                : post
            );
        case 'DELETE_POST':
            console.log(state.filter(post => post.id !== action.id));
            return state.filter(post => post.id !== action.id);
        default:
            return state;
    }
}

export default posts;