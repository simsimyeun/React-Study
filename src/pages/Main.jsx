import React, { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import 'swiper/css/navigation';
import { Navigation, Autoplay } from 'swiper/modules';

export default function Main() {
    return (
        <>
            <section className="mainContainer">
              <div className="gs01">
                <div>
                  <h2 className="utBd42">FALL INTO COMFORT</h2>
                  <p className="utLt22">
                    If you're in search of warm and inviting furniture to enhance the
                    coziness of your home this fall, look no further. Here, you'll discover
                    a wide selection of timeless styles that have been thoughtfully designed
                    with your comfort in mind.
                  </p>
                  <Link to="/furniture/sofa" className="utBd16 mBtn">
                        <span>SHOP THE FURNITURE</span>
                  </Link>
                </div>
              </div>
              {/* main banner */}
              <div>
                <div className="bdX">
                  <h2 className="utBd72 bls08">GET COZY</h2>
                  <p className="utLt20 gs11">
                    Weather that crisp fall feeling in style by snuggling up in your new
                    favorite living room seat.
                  </p>
                  <Link to="/furniture/seating" className="leafBtnA utBd20">SHOP NOW</Link>
                </div>
              </div>
              {/* get cozy */}
              <div>
                <h3 className="utBd52 bls08 wFull">
                  <mark className="utBk16 dyB">MADE FOR DINING</mark>
                  Dining Season
                </h3>
                <p className="utRr16 bls08">
                  Get ready to host this holiday season when you style your dining room with
                  mid-century, rustic or contemporary designs!
                </p>
                <Swiper
                 slidesPerView={4}
                 spaceBetween={10}
                 navigation={true}
                 loop={true}
                 modules={[Navigation]} 
                 className="mySwiper txtC">
                  <SwiperSlide>
                    <img src="../images/sp_main_pro_01.png" alt="Karsten Dining Chair" />
                    <mark className="utBd18 rs03 dyB">$229.00</mark>
                    <b className="utBd20 gs10">Karsten Dining Chair</b>
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src="images/sp_main_pro_02.png" alt="Acero Extension Dinning Table" />
                    <mark className="utBd18 rs03 dyB">$2,999.00</mark>
                    <b className="utBd20 gs10">Acero Extension Dinning Table</b>
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src="images/sp_main_pro_03.png" alt="Kyla Swivel Dining Chair" />
                    <span className="dyB">
                      <img src="images/sp_main_pro_03_tex01.png" alt="saga green" />
                      <img src="images/sp_main_pro_03_tex02.png" alt="mushroom grey" />
                    </span>
                    <mark className="utBd18 rs03 dyB">$1,899.00</mark>
                    <b className="utBd20 gs10">Kyla Swivel Dining Chair</b>
                  </SwiperSlide>
                  <SwiperSlide>
                      <img src="images/sp_main_pro_04.png" alt="Enzo Dining Table" />
                      <mark className="utBd18 rs03 dyB">$1,299.00</mark>
                      <b className="utBd20 gs10">Enzo Dining Table</b>
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src="images/sp_main_pro_05.png" alt="Avanja Dining Chair" />
                    <span className="dyB">
                      <img src="images/sp_main_pro_05_tex01.png" alt="light grey" />
                      <img src="images/sp_main_pro_05_tex02.png" alt="blue" />
                    </span>
                    <mark className="utBd18 rs03 dyB">$149.00</mark>
                    <b className="utBd20 gs10">Avanja Dining Chair</b>
                  </SwiperSlide>
                </Swiper>
                {/* <ul className="mainSlider txtC">
                  <li>
                    <a href="detail_02_Seating25.html">
                      <img src="images/sp_main_pro_01.png" alt="Karsten Dining Chair" />
                      <mark className="utBd18 rs03 dyB">$229.00</mark>
                      <b className="utBd20 gs10">Karsten Dining Chair</b>
                    </a>
                  </li>
                  <li>
                    <a href="detail_03_Tables11.html">
                      <img
                        src="images/sp_main_pro_02.png"
                        alt="Acero Extension Dinning Table"
                      />
                      <mark className="utBd18 rs03 dyB">$2,999.00</mark>
                      <b className="utBd20 gs10">Acero Extension Dinning Table</b>
                    </a>
                  </li>
                  <li>
                    <a href="detail_02_Seating23_01.html">
                      <img src="images/sp_main_pro_03.png" alt="Kyla Swivel Dining Chair" />
                      <span className="dyB">
                        <img src="images/sp_main_pro_03_tex01.png" alt="saga green" />
                        <img src="images/sp_main_pro_03_tex02.png" alt="mushroom grey" />
                      </span>
                      <mark className="utBd18 rs03 dyB">$1,899.00</mark>
                      <b className="utBd20 gs10">Kyla Swivel Dining Chair</b>
                    </a>
                  </li>
                  <li>
                    <a href="detail_03_Tables19.html">
                      <img src="images/sp_main_pro_04.png" alt="Enzo Dining Table" />
                      <mark className="utBd18 rs03 dyB">$1,299.00</mark>
                      <b className="utBd20 gs10">Enzo Dining Table</b>
                    </a>
                  </li>
                  <li>
                    <a href="detail_02_Seating20_01.html">
                      <img src="images/sp_main_pro_05.png" alt="Avanja Dining Chair" />
                      <span className="dyB">
                        <img src="images/sp_main_pro_05_tex01.png" alt="light grey" />
                        <img src="images/sp_main_pro_05_tex02.png" alt="blue" />
                      </span>
                      <mark className="utBd18 rs03 dyB">$149.00</mark>
                      <b className="utBd20 gs10">Avanja Dining Chair</b>
                    </a>
                  </li>
                </ul> */}
              </div>
              {/* dining season */}
              <div>
                <h3 className="utBd52 bls08 wFull">
                  <mark className="utBk16 dyB">COMPLIMENTARY PIECES</mark>
                  For your inspiration.
                </h3>
                <img src="images/img_main_01_ins.png" alt="picture01" className="dyBFull" />
                <img src="images/img_main_02_ins.png" alt="picture02" className="dyBFull" />
              </div>
              {/* ins */}
              <div>
                <img src="images/img_main_03_collection.png" alt="collection" className="dyBFull" />
                <div>
                  <h3 className="utBd52 bls08 wFull">
                    <mark className="utBk16 dyB">GO TO SEE...</mark>
                    Our Collection.
                  </h3>
                  <p className="utRr16 bls08">
                    We have a collections that blend perfectly with your style and create a
                    curated look.
                  </p>
                  <ul className="utRr16">
                    <li className="poR poSB">Supremely plush yet supportive feel</li>
                    <li className="poR poSB">A variety of styles</li>
                    <li className="poR poSB">
                      Constructed with solid and engineered woods
                    </li>
                    <li className="poR poSB">A variety of materials</li>
                  </ul>
                  <Link to="/collection" className="utBd16 leafBtnB">SEE COLLECTION</Link>
                </div>
              </div>
              {/* collection */}
              <div>
                <h3 className="utBd52 bls08 wFull">
                  <mark className="utBk16 dyB">STORAGE</mark>
                  Design and Practicality
                </h3>
                <p className="utRr16 bls08">Furniture that achieves both!</p>
                <Swiper
                 slidesPerView={4}
                 spaceBetween={10}
                 navigation={true}
                 loop={true}
                 modules={[Navigation]} 
                 className="mySwiper txtC">
                  <SwiperSlide>
                    <img src="images/sp_main_pro_06.png" alt="Luciana 2-Door Curio" />
                    <mark className="utBd18 rs03 dyB">$2,299.00</mark>
                    <b className="utBd20 gs10">Luciana 2-Door Curio</b>
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src="images/sp_main_pro_07.png" alt="Acero SideBoard" />
                    <mark className="utBd18 rs03 dyB">$2,599.00</mark>
                    <b className="utBd20 gs10">Acero SideBoard</b>
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src="images/sp_main_pro_08.png" alt="Mondiana 2-Door Curio" />
                    <mark className="utBd18 rs03 dyB">$2,199.00</mark>
                    <b className="utBd20 gs10">Mondiana 2-Door Curio</b>
                  </SwiperSlide>
                  <SwiperSlide>
                      <img src="images/sp_main_pro_09.png" alt="Holfred SideBoard" />
                      <mark className="utBd18 rs03 dyB">$999.00</mark>
                      <b className="utBd20 gs10">Holfred SideBoard</b>
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src="images/sp_main_pro_10.png" alt="Knox High Chest" />
                    <mark className="utBd18 rs03 dyB">$449.00</mark>
                    <b className="utBd20 gs10">Knox High Chest</b>
                  </SwiperSlide>
                </Swiper>
                {/* <ul className="mainSlider txtC">
                  <li>
                    <a href="detail_04_Storage15.html">
                      <img src="images/sp_main_pro_06.png" alt="Luciana 2-Door Curio" />
                      <mark className="utBd18 rs03 dyB">$2,299.00</mark>
                      <b className="utBd20 gs10">Luciana 2-Door Curio</b>
                    </a>
                  </li>
                  <li>
                    <a href="detail_04_Storage09.html">
                      <img src="images/sp_main_pro_07.png" alt="Acero SideBoard" />
                      <mark className="utBd18 rs03 dyB">$2,599.00</mark>
                      <b className="utBd20 gs10">Acero SideBoard</b>
                    </a>
                  </li>
                  <li>
                    <a href="detail_04_Storage18.html">
                      <img src="images/sp_main_pro_08.png" alt="Mondiana 2-Door Curio" />
                      <mark className="utBd18 rs03 dyB">$2,199.00</mark>
                      <b className="utBd20 gs10">Mondiana 2-Door Curio</b>
                    </a>
                  </li>
                  <li>
                    <a href="detail_04_Storage12.html">
                      <img src="images/sp_main_pro_09.png" alt="Holfred SideBoard" />
                      <mark className="utBd18 rs03 dyB">$999.00</mark>
                      <b className="utBd20 gs10">Holfred SideBoard</b>
                    </a>
                  </li>
                  <li>
                    <a href="detail_04_Storage29.html">
                      <img src="images/sp_main_pro_10.png" alt="Knox High Chest" />
                      <mark className="utBd18 rs03 dyB">$449.00</mark>
                      <b className="utBd20 gs10">Knox High Chest</b>
                    </a>
                  </li>
                </ul> */}
              </div>
              {/* de and pra */}
              <div>
                <img src="images/img_main_04.png" alt="dream bed" className="dyBFull" />
                <div>
                  <h3 className="utBd52 bls08 wFull">YOUR DREAM BED</h3>
                  <p className="utRr16 bls08">
                    The perfect bed starts with details you love: think warm walnut tones +
                    a wide range of dreamy designs that fill your room with undeniable
                    style.
                  </p>
                  <Link to="/furniture/bed" className="utBd16 mBtn">
                        <span>SHOP BED</span>
                  </Link>
                </div>
              </div>
              {/* bed */}
              <div className="bBe">
                <div>
                  <div>
                    <h3 className="utbd52 wFull">LAYERED LIGHTING</h3>
                    <p className="utRr16 bls08">
                      Illuminate your day-to-day with multiple light sources to enhance your
                      sense of coziness and warmth.
                    </p>
                    <Link to="/decor/lighting" className="utBd16 leafBtnB">SHOP LIGHTING</Link>
                  </div>
                  <img src="images/img_main_05.png" alt="layered lighting" className="dyBFull"/>
                </div>
              </div>
              {/* light */}
              <div>
                <div>
                  <h3 className="utbd52 wFull">Custom Order</h3>
                  <p className="utRr16 bls08">
                    Explore more than 100 pieces avail able for custom order. Pick the one
                    you love.{" "}
                  </p>
                  <Link to="/customOrder" className="utBd16 mBtn">
                        <span>GO CUSTOM</span>
                  </Link>
                </div>
              </div>
              {/* custom order */}
              <Swiper
               slidesPerView={9}
               spaceBetween={10}
               loop={true}
               autoplay={{
                    delay: 0,
                    disableOnInteraction: false,
                  }}
               speed={3500}
               modules={[Autoplay]}
               className="mySwiper">
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_01.png" alt="ticker01" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_02.png" alt="ticker02" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_03.png" alt="ticker03" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_04.png" alt="ticker04" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_05.png" alt="ticker05" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_06.png" alt="ticker06" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_07.png" alt="ticker07" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_08.png" alt="ticker08" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_09.png" alt="ticker09" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_10.png" alt="ticker10" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_11.png" alt="ticker11" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_12.png" alt="ticker12" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_13.png" alt="ticker13" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_14.png" alt="ticker14" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_15.png" alt="ticker15" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_16.png" alt="ticker16" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_17.png" alt="ticker17" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_18.png" alt="ticker18" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_19.png" alt="ticker19" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_20.png" alt="ticker20" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_21.png" alt="ticker21" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_22.png" alt="ticker22" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_23.png" alt="ticker23" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_24.png" alt="ticker24" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_25.png" alt="ticker25" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_26.png" alt="ticker26" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_27.png" alt="ticker27" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_28.png" alt="ticker28" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_29.png" alt="ticker29" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_30.png" alt="ticker30" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_31.png" alt="ticker31" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_32.png" alt="ticker32" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_33.png" alt="ticker33" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_34.png" alt="ticker34" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_35.png" alt="ticker35" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_36.png" alt="ticker36" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_37.png" alt="ticker37" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_38.png" alt="ticker38" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_39.png" alt="ticker39" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="../images/sp_main_tiker_40.png" alt="ticker40" />
                </SwiperSlide>
              </Swiper>
              {/* <ul className="mainTicker">
                <li>
                  <img src="images/sp_main_tiker_01.png" alt="ticker01" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_02.png" alt="ticker02" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_03.png" alt="ticker03" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_04.png" alt="ticker04" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_05.png" alt="ticker05" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_06.png" alt="ticker06" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_07.png" alt="ticker07" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_08.png" alt="ticker08" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_09.png" alt="ticker09" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_10.png" alt="ticker10" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_11.png" alt="ticker11" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_12.png" alt="ticker12" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_13.png" alt="ticker13" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_14.png" alt="ticker14" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_15.png" alt="ticker15" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_16.png" alt="ticker16" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_17.png" alt="ticker17" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_18.png" alt="ticker18" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_19.png" alt="ticker19" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_20.png" alt="ticker20" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_21.png" alt="ticker21" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_22.png" alt="ticker22" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_23.png" alt="ticker23" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_24.png" alt="ticker24" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_25.png" alt="ticker25" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_26.png" alt="ticker26" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_27.png" alt="ticker27" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_28.png" alt="ticker28" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_29.png" alt="ticker29" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_30.png" alt="ticker30" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_31.png" alt="ticker31" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_32.png" alt="ticker32" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_33.png" alt="ticker33" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_34.png" alt="ticker34" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_35.png" alt="ticker35" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_36.png" alt="ticker36" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_37.png" alt="ticker37" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_38.png" alt="ticker38" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_39.png" alt="ticker39" />
                </li>
                <li>
                  <img src="images/sp_main_tiker_40.png" alt="ticker40" />
                </li>
              </ul> */}
              {/* ticker */}
              <div className="bBe poR">
                <h2 className="utLt36 txtC">JOIN US</h2>
                <p className="utBd16 bls08 txtC">
                  Sign up to receive our email newsletter for furniture &amp; interior
                  design inspiration, &amp; be the first to hear about upcoming offers &amp;
                  promotions.
                </p>
                <form>
                  <fieldset className="txtC">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="utRr16 bgT"
                      required=""
                      title="enter ur email"
                    />
                    <input
                      type="submit"
                      defaultValue="SUBMIT"
                      className="utBd16 leafBtnB popUpBtn"
                      data-popup="sendPopups"
                    />
                  </fieldset>
                </form>
                {/* <div id="sendPopups">
                  <div>
                    <input type="button" defaultValue="close" className="closeBtn" />
                    <span className="utLt36">Send Complete!</span>
                    <input
                      type="button"
                      defaultValue="OK"
                      className="utBd20 closeBtn okBtn"
                    />
                  </div>
                </div> */}
              </div>
              {/* join us */}
            </section>
        </>
    );
}

