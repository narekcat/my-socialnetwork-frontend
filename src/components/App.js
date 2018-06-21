import React from 'react';
import { Container, Row, Col } from 'reactstrap';
import AddPost from '../containers/AddPost';
import PostList from '../containers/PostList';

const App = () => (
    <Container>
        <Row>
            <Col>
                <AddPost />
            </Col>
        </Row>
        <Row>
            <Col>
                <PostList />
            </Col>
        </Row>
    </Container>
)

export default App;