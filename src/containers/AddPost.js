import React from 'react';
import { connect } from 'react-redux';
import {
    Button,
    Form,
    FormGroup,
    Label,
    Input
} from 'reactstrap';
import { addPost } from '../actions';

let AddPost = ({ dispatch }) => {
    let title;
    let body;

    return (
        <div>
            <h2>Add new post</h2>
            <Form
                onSubmit={e => {
                    e.preventDefault();
                    if (!title.value.trim() || !body.value.trim()) {
                        return;
                    }
                    dispatch(addPost(title.value, body.value));
                    title.value = '';
                    body.value = '';
                }}
            >
                <FormGroup>
                    <Label for="postTitle">Title</Label>
                    <Input
                        type="text"
                        id="postTitle"
                        placeholder="Post's title"
                        innerRef={node => title = node}
                    />
                </FormGroup>
                <FormGroup>
                    <Label for="postBody">Body</Label>
                    <Input
                        type="textarea"
                        id="postBody"
                        placeholder="Post's body"
                        rows="6"
                        innerRef={node => body = node}
                    />
                </FormGroup>
                <Button type="submit" color="primary">
                    Add Post
                </Button>
            </Form>
        </div>
    );
}

export default connect()(AddPost)