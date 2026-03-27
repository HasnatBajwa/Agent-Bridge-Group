import './Footer.css';
import {Link} from "react-router-dom"
const Footer = () => {
    return (
        <>
            <footer class="footer">
                <div class="footer-container">

                    
                    <div class="footer-col">
                        <h2 class="footer-logo">Agent Bridge Group</h2>
                        <p class="footer-text">
                            We connect homeowners with top real estate agents, helping you close more deals without the hassle.
                        </p>
                    </div>

                    <div class="footer-col">
                        <h3>Quick Links</h3>
                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link>About Us</Link></li>
                            <li><Link>Reviews</Link></li>
                            <li><Link>Contact</Link></li>
                        </ul>
                    </div>

                    
                    <div class="footer-col">
                        <h3>Services</h3>
                        <ul>
                            <li>Lead Generation</li>
                            <li>Follow-Ups</li>
                            <li>Appointment Setting</li>
                        </ul>
                    </div>

                   
                    <div class="footer-col">
                        <h3>Contact</h3>
                        <p>Email: contact@agentbridgegroup.com</p>
                        {/* <p>Phone: +1 234 567 890</p> */}
                    </div>

                </div>

                <div class="footer-bottom">
                    <p>© 2026 Agent Bridge. All rights reserved.</p>
                </div>
            </footer>
        </>
    );
}
export default Footer;