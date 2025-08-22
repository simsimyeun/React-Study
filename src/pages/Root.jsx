import React from 'react';
import { Outlet } from 'react-router';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Root() {
    return (
        <div>
            <link rel="stylesheet" href="/css/import.css" />
            <Header></Header>
            <Outlet />
            <Footer />
        </div>
    );
}

