import { Card, CardActions, CardMedia, IconButton, Link, Tooltip, Typography } from "@mui/material";
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';

import aiImg from '../../images/image-proxy.png'
import aiVid from '../../images/video_Ai.png'
import aiCode from '../../images/code.jpg'
import { useState } from "react";
import { backgroundColor } from "@mui/system";

const Imgs = [aiImg, aiCode, aiVid];

const Product = ({listItem}:any) => {
    const [isFavourite, setIsFavourite] = useState(false);

    const handleFavourites = () =>{
        setIsFavourite(!isFavourite)
    }

    return (
        <Card sx={{maxwidth:300,backgroundColor:"whitesmoke"}}>
        <h4 className="text-2xl p-4"> {listItem.name} </h4>
        <div className="h-85">
        <CardMedia
            component="img"
            image={Imgs[listItem.id-1]}
            sx={{height:"100%"}}
        />
        </div>
        <div className="p-4">
            <Typography> {listItem.description} <Link href = {listItem.id} >Read More</Link> </Typography>
            <Typography sx={{fontStyle:"italic"}}> Rs.{listItem.price} only </Typography>
            <CardActions className="flex justify-between">
                {!isFavourite && <Tooltip title="Add to Wishlist">
                    <IconButton onClick={handleFavourites}><FavoriteBorderIcon></FavoriteBorderIcon> </IconButton>
                </Tooltip> }
                { isFavourite &&
                <Tooltip title="Added to Wishlist">
                    <IconButton onClick={handleFavourites}><FavoriteIcon sx={{ color: 'red'}}></FavoriteIcon></IconButton>
                </Tooltip> }
                <Tooltip title="Add to Cart">
                <AddShoppingCartIcon></AddShoppingCartIcon>
                </Tooltip>
            </CardActions>
        </div>
    </Card>
    )
}

export default Product;