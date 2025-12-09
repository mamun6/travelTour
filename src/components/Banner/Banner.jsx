import React from "react";
import { Carousel } from "react-bootstrap";
import sliderImg from "../../assets/images/slider/1.png";
import sliderImg1 from "../../assets/images/slider/2.png";
import "../Banner/banner.css"

const Banner = () => {
  return (
    <>
      <section className="slider">
        <Carousel variant="dark">
          <Carousel.Item>
            <img src={sliderImg} className="d-block w-100" alt="First slide" />
            <Carousel.Caption>
              <div className="slider_des">
                <h5 className="heading">
                  JOURNEY TO <span>EXPLORE WORLD</span>
                </h5>
                <p className="sub_text">
                 পর্যটন বলতে বিনোদন বা আমোদ-প্রমোদ বা জ্ঞান অর্জনের উদ্দেশ্যে এক স্থান থেকে অন্য স্থানে ভ্রমণকে বোঝানো হয়। 
                 বাংলাদেশ একটি বৈচিত্র্যপূর্ণ প্রাকৃতিক সৌন্দর্য এবং সমৃদ্ধ সাংস্কৃতিক ঐতিহ্যের অধিকারী দেশ হওয়ায় এখানে পর্যটন শিল্পের অপার সম্ভাবনা রয়েছে। 
                 এটি দেশের অর্থনৈতিক উন্নয়নেও গুরুত্বপূর্ণ ভূমিকা পালন করে। 
                </p>
              </div>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <img src={sliderImg1} className="d-block w-100" alt="First slide" />
            <Carousel.Caption>
              <div className="slider_des">
                <h5 className="heading">
                  BEAUTIFUL PLACE <span>TO VISIT</span>
                </h5>
                <p className="sub_text">
                  পার্বত্য চট্টগ্রাম রাঙ্গামাটি, বান্দরবান এর নয়নাভিরাম দৃশ্য, পাহাড়, ঝর্ণা এবং সুন্দরবনের ম্যানগ্রোভ বন ইকো-ট্যুরিজমের জন্য আদর্শ।
                </p>
              </div>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>
      </section>
    </>
  );
};

export default Banner;
