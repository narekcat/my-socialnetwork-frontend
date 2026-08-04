import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import Post from '../components/Post';
import * as actions from '../actions';
import FetchError from '../components/FetchError';

class PostList extends Component {
    componentDidMount() {
        this.fetchData();
    }

    componentDidUpdate() {
        // this.fetchData();
    }

    fetchData() {
        const { fetchPosts } = this.props;
        fetchPosts().then(() => console.log('done!'));
    }

    render() {
        const {
            editPost,
            deletePost,
            errorMessage,
            posts,
            isFetching 
        } = this.props;

        if (isFetching && !posts.length) {
            return <p>Loading...</p>;
        }

        if (errorMessage && !posts.length) {
            return (
                <FetchError
                    message={errorMessage}
                    onRetry={() => this.fetchData()}
                />
            );
        }

        return (
            <div>
                <h2>All posts</h2>
                <ul>
                    {posts.map(post => (
                        <Post
                            key={post.id}
                            {...post}
                            onEditPost={editPost}
                            onDeletePost={() => deletePost(post.id)}
                        />
                    ))}
                </ul>
            </div>
        );
    }
}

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
    posts: state.posts,
    errorMessage: state.errorMessage,
    isFetching: state.isFetching
});

export default connect(
    mapStateToProps,
    actions
)(PostList)
