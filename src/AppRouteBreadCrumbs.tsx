import { Breadcrumbs, Typography } from '@mui/material';
import { MemoryRouter, Route, Routes, Link } from 'react-router-dom';


export const DisplayBreadCrumb = () =>{
   
    return(
        <MemoryRouter>
            <Routes>
                <Route path='/' element={<h1> HELLO </h1>}>
                    <Breadcrumbs>
                        <Link to="/"> Home </Link>
                        <Link to="/products"> Products </Link>
                    </Breadcrumbs>
                </Route>
            </Routes>
        </MemoryRouter>
    )
}