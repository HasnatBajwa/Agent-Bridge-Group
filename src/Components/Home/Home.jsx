import Header from "../Header/Header";
import Reviews from "../../Modules/Reviews/Reviews";
import Footer from "../Footer/Footer";
import './Home.css';
import Connecting from '../../Assets/Connecting-agents.png';

const Home = () => {
    return (
        <>
            <Header />
            <div className="homepage-main">
                <div className="inner-content">
                    <div className="top-content-container">
                        <p className="paragraph">
                            We’re confident in our ability to deliver real results—and we stand by it. <br />
                            <span className="large-txt gradient">Once you start receiving your Free Listing Appointments</span>, <br />we’re sure you’ll want us to keep your calendar consistently booked.
                        </p>

                    </div>
                    <div className="banner-contain">
                        <img src={Connecting} alt="" className="banner" />
                    </div>
                    <div className="our-work-container">
                        <h1 className="title-main gradient">
                            A Straightforward 3-Step Process to Success
                        </h1>
                        <div className="steps-container">
                            <div className="col card">
                                <h2 className="title gradient">
                                    We Handle the Calls, You Close the Deals
                                </h2>
                                <p className="steps-txt">
                                    Say goodbye to time-consuming cold calls. We do the heavy lifting, connecting you only with motivated, ready-to-talk leads.
                                </p>
                            </div>
                            <div className="col card">
                                 <h2 className="title gradient">
                                    Every Lead, Every Time—No Missed Follow-Ups
                                </h2>
                                <p className="steps-txt">
                                    The real opportunity is in the follow-up. We nurture every lead until they’re ready—so you’re always the first they think of.
                                </p>
                            </div>
                            <div className="col card">
                                 <h2 className="title gradient">
                                    Seal More Deals, Worry Less
                                </h2>
                                <p className="steps-txt">
                                    Stop spending time on low-value tasks. Let us handle your prospecting and follow-ups so you can focus on closing deals and growing your business.
                                </p>
                            </div>
                        </div>
                    </div>
                    <Reviews/>
                    <Footer/>
                </div>
            </div>
        </>
    );
}
export default Home;