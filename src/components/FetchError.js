import React from 'react';
import { Button } from 'reactstrap';

const FetchError = ({ message, onRetry }) => (
    <div>
        <p>Could not fetch posts. {message}</p>
        <Button color="secondary" onClick={onRetry}>Retry</Button>
    </div>
);

export default FetchError;