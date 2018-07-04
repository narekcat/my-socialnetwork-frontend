import { v4 } from 'uuid';

const fakeDatabase = {
    posts: [{
        id: v4(),
        title: 'JavaScript',
        description: 'JavaScript description ...'
    }, {
        id: v4(),
        title: 'Java',
        description: 'Java description ...'
    }, {
        id: v4(),
        title: 'Ruby',
        description: 'Ruby description ...'
    }]
};

const delay = (ms) =>
    new Promise(resolve => setTimeout(resolve, ms));

export const fetchPosts = () =>
    delay(500).then(() => {
        // if (Math.random() > 0.5) {
        //     throw new Error('Boom!');
        // }

        return fakeDatabase.posts;
    });

export const addPost = (title, description) =>
    delay(500).then(() => {
        const post = {
            id: v4(),
            title,
            description
        };
        fakeDatabase.posts.push(post);
        return post;
    });

export const editPost = (id, newTitle, newDescription) =>
    delay(500).then(() => {
        const post = fakeDatabase.posts.find(p => p.id === id);
        if (!post) {
            throw new Error(`Post with id: ${id} not found.`);
        }
        post.title = newTitle;
        post.description = newDescription;
        return post;
    });

export const deletePost = (id) => 
    delay(500).then(() => {
        const post = fakeDatabase.posts.find(p => p.id === id);
        if (!post) {
            throw new Error(`Post with id: ${id} not found.`);
        }
        fakeDatabase = fakeDatabase.filter(p => p.id !== id);
        return true;
    });