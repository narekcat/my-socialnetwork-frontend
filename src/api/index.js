import { v4 } from 'uuid';

const fakeDatabase = {
    posts: [{
        id: v4(),
        title: 'JavaScript',
        body: 'JavaScript body ...'
    }, {
        id: v4(),
        title: 'Java',
        body: 'Java body ...'
    }, {
        id: v4(),
        title: 'Ruby',
        body: 'Ruby body ...'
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

export const addPost = (title, body) =>
    delay(500).then(() => {
        const post = {
            id: v4(),
            title,
            body
        };
        fakeDatabase.posts.push(post);
        return post;
    });

export const editPost = (id, newTitle, newbody) =>
    delay(500).then(() => {
        const post = fakeDatabase.posts.find(p => p.id === id);
        if (!post) {
            throw new Error(`Post with id: ${id} not found.`);
        }
        post.title = newTitle;
        post.body = newbody;
        return post;
    });

export const deletePost = (id) => 
    delay(500).then(() => {
        const postIdx = fakeDatabase.posts.findIndex(p => p.id === id);
        if (postIdx === -1) {
            throw new Error(`Post with id: ${id} not found.`);
        }
        fakeDatabase.posts.splice(postIdx, 1);
        return id;
    });