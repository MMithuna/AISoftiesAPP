import './footer.css';
import { BottomNavigation, BottomNavigationAction } from '@mui/material';
import Help from '@mui/icons-material/Help';

const Footer = () => {
    return(
        <div className="footer">
            <div className='copyrights'>
                All Rights Reserved
            </div>
            <BottomNavigation className="right-pane" showLabels>
                <BottomNavigationAction label="Help" icon={<Help />} />
            </BottomNavigation>
            {/* <div className="right-pane">
                <span> Help </span>
                <span> Contact Us </span>
            </div> */}
        </div>
    )
}

export default Footer;