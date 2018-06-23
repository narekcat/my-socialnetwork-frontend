import React from 'react';
import PropTypes from 'prop-types';
import { Button, ButtonGroup } from 'reactstrap';

class Post extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            editable: false
        };
        this.openEditPostForm = this.openEditPostForm.bind(this);
        this.onSavePost = this.onSavePost.bind(this);
    }

    openEditPostForm() {
        this.setState({ editable: true });
    }

    onSavePost() {
        if (!this.title.innerHTML || !this.body.innerHTML) {
            return;
        }
        this.props.onEditPost(this.props.id, this.title.innerHTML, this.body.innerHTML);
        this.setState({ editable: false });
    }

    render() {
        return (
            <li>
                <h3 
                    className="post_title" 
                    contentEditable={this.state.editable} 
                    suppressContentEditableWarning={true}
                    ref={node => this.title = node}
                >
                    {this.props.title}
                </h3>
                <p 
                    className="post_body" 
                    contentEditable={this.state.editable} 
                    suppressContentEditableWarning={true}
                    ref={node => this.body = node}
                >
                    {this.props.body}
                </p>
                {
                    !this.state.editable
                    ? (
                        <ButtonGroup>
                            <Button color="secondary" onClick={this.openEditPostForm}>Edit</Button>
                            <Button color="danger" onClick={this.props.onDeletePost}>Delete</Button>
                        </ButtonGroup>
                    ) : (
                        <Button color="secondary" onClick={this.onSavePost}>Save</Button>
                    )
                }
                <hr />
            </li>
        )
    }
}

Post.propTypes = {
    title: PropTypes.string.isRequired,
    body: PropTypes.string.isRequired,
    onEditPost: PropTypes.func.isRequired,
    onDeletePost: PropTypes.func.isRequired
}

export default Post;