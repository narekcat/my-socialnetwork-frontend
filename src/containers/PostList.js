import React from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import Post from '../components/Post';
import { editPost, deletePost } from '../actions';

const PostList = ({ posts, editPost, deletePost }) => (
    <div>
        <h2>All posts</h2>
        <ul>
            {posts.map(post => (
                <Post
                    key={post.id}
                    {...post}
                    onEditPost = {editPost}
                    onDeletePost = {() => deletePost(post.id)}
                />
            ))}
        </ul>
    </div>
)

PostList.propTypes = {
    posts: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.string.isRequired,
            title: PropTypes.string.isRequired,
            body: PropTypes.string.isRequired
        }).isRequired
    ).isRequired,
    deletePost: PropTypes.func.isRequired
}

const mapStateToProps = state => ({
    posts: state.posts
});

const mapDispatchToProps = dispatch => ({
    editPost: (id, title, body) => dispatch(editPost(id, title, body)),
    deletePost: id => dispatch(deletePost(id))
});

export default connect(
    mapStateToProps,
    mapDispatchToProps
)(PostList)
