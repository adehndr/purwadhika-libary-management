import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import AdminPage from '../pages/AdminPage';
import UserPage from '../pages/UserPage';
import BookPage from '../pages/BookPage';
import Login from '../components/Login';
import Register from '../components/Register';

const AppRoutes: React.FC = () => {
    return (
        <Router>
            {/* <Switch> */}
                <Route path="/" exact component={Login} />
                <Route path="/register" component={Register} />
                <Route path="/admin" component={AdminPage} />
                <Route path="/user" component={UserPage} />
                <Route path="/book/:id" component={BookPage} />
            {/* </Switch> */}
        </Router>
    );
};

export default AppRoutes;

// 