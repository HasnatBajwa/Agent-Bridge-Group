import './Header.css';
import Logo from '../../Assets/agent-group-logo.png';
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <div className="header-container">
            <div className="inner-content">
                <div className="header-left">
                    <Link className='logo' to="/">
                        <img className="main-logo" src={Logo} alt="logo" />
                    </Link>
                </div>
                <div className="header-right">
                    <Link className='link'>
                    <span className="links">About Us</span>
                    
                    </Link>
                    <Link className='link'>
                    <span className="links">Reviews</span>
                    
                    </Link>
                    <Link className='link'> 
                    <span className="links">Contact Us</span>
                    
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Header;