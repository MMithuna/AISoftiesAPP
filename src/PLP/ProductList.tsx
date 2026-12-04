import Product from './Product';
import axios from 'axios';
import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';
import { Breadcrumbs, Typography } from '@mui/material';
import Link from '@mui/material/Link'

const ProductList = () => {

  const getProdList = gql`
    query GetProds{
      getProducts {
        id,name, description, price
      }
    }`

  const {loading, error, data} = useQuery(getProdList);
  // const products = data?.getProducts;

  return (
    <div>
      <h2> Products </h2>
      <Breadcrumbs>
        <Link href="/">
          Home
        </Link>
        <Typography> Products </Typography>
      </Breadcrumbs>
      <div className='grid grid-cols-4 gap-4'>
        {data?.getProducts?.map((product:{}) => 
          <Product listItem={product} key={product?.id}></Product>
        )}
      </div>   
    </div>
  )
}

export default ProductList;