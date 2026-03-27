import './Reviews.css';
import Vincent from "../../Assets/Vincent.jpg";
import Steph from "../../Assets/Steph.jpeg";
import Kate from "../../Assets/Kate.jpeg";
const Reviews = () => {
    return (
        <>
            <section class="reviews-section">
                <h2 class="section-title gradient">What Our Clients Say</h2>

                <div class="reviews-container">

                    <div class="review-card">
                        <img src={Steph} alt="client" class="avatar"/>
                            <div class="stars">★★★★★</div>
                            <p class="review-text">
                                “These guys completely changed how I handle leads. I now only talk to serious sellers!”
                            </p>
                            <div class="review-footer">
                                <h4>Stephanie Mitchell</h4>
                                <span>Real Estate Agent</span>
                            </div>
                    </div>

                    <div class="review-card">
                        <img src={Kate} alt="client" class="avatar"/>
                            <div class="stars">★★★★★</div>
                            <p class="review-text">
                                “The follow-up system is incredible. I’ve closed more deals in 2 months than I did in 6.”
                            </p>
                            <div class="review-footer">
                                <h4>Katherine Ruiz</h4>
                                <span>Real Estate Agent</span>
                            </div>
                    </div>

                    <div class="review-card">
                        <img src={Vincent} alt="client" class="avatar"/>
                            <div class="stars">★★★★★</div>
                            <p class="review-text">
                                “No more cold calling stress. I just focus on closing now—game changer.”
                            </p>
                            <div class="review-footer">
                                <h4>Vincent</h4>
                               <span>Real Estate Agent</span>
                            </div>
                    </div>

                </div>
            </section>
        </>
    );
}
export default Reviews;