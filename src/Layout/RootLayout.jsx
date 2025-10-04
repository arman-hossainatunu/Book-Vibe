import React, { Suspense } from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { Outlet } from 'react-router';
import Home from '../Pages/Home';


const RootLayout = () => {
    return (
        <div>
            <Navbar></Navbar>
           
            <Suspense fallback={ <p>Looding.....</p>}>
                <Outlet></Outlet>
            </Suspense>
            <Footer></Footer>
        </div>
    );
};

export default RootLayout;