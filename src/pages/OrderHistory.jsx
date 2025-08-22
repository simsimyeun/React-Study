import React from 'react';
import SideNav from '../components/sideNav';


export default function OrderHistory(){
    return(
        <>
          <section className="orderContainer">
            <SideNav sideTab ="user" />
            <div>
              <h2 className="utBd72 bs03">My Order History</h2>
              <div>
                <time dateTime="2024-03-05" className="utLt22 gs09 dyB bdX">
                  24.03.05
                </time>
                <ul>
                  <li>
                    <div className="poR bdX">
                      <sup className="utBd20 gs01 poA bdX">1</sup>
                      <img
                        src="images/sp_main_cart_01.png"
                        alt="Laila Linen Duvet Cover + Shams Set - Desert Rose"
                      />
                    </div>
                    <dl className="bdX">
                      <dt className="pwbL26">
                        Laila Linen Duvet Cover + Shams Set - Desert Rose
                      </dt>
                      <dd className="utLt18">Desert Rose</dd>
                      <dd className="utLt18">Estn-King</dd>
                    </dl>
                    <strong className="utBd20 bls03">Shipped</strong>
                  </li>
                  <li>
                    <div className="poR bdX">
                      <sup className="utBd20 gs01 poA bdX">1</sup>
                      <img
                        src="images/sp_main_cart_02.png"
                        alt="Voss Leather Power Reclining Sectional"
                      />
                    </div>
                    <dl className="bdX">
                      <dt className="pwbL26">Voss Leather Power Reclining Sectional</dt>
                      <dd className="utLt18">Frost NCS-156E</dd>
                    </dl>
                    <strong className="utBd20 bs03">Shipping</strong>
                    <input
                      type="button"
                      defaultValue="Return Request"
                      data-popup="reRequest"
                      className="utMm18 popUpBtn gs01 bBs04"
                    />
                  </li>
                </ul>
              </div>
              {/* <div id="requestPopup">
                <div>
                  <input type="button" defaultValue="close" className="closeBtn" />
                  <span className="utLt36">Would you like to return request?</span>
                  <input
                    type="button"
                    defaultValue="YES"
                    className="utBd20 gs01 bBs03"
                  />
                  <input
                    type="button"
                    defaultValue="NO"
                    className="utBd20 closeBtn gs01 bBs04"
                  />
                </div>
              </div> */}
              <div className="bBe dyB bdX">
                <div>
                  <strong className="utBd20 gs05 dyB">Shipping Address</strong>
                  <address className="utLt18 dyB">
                    Gyeonggi-do Siheung-si Inseon-gil77 Buliding243 Room#1004 - 15002
                  </address>
                  <b className="utLt18 dyB">simsim0112@naver.com</b>
                  <span className="utLt18">010-1234-0123</span>
                </div>
                <div id="reRequest" className="dyN poR">
                  <strong className="utBd20 gs05 dyB">Return Request</strong>
                  <div className="utMm14 selectRequest">
                    <span className="gs04 dyB bdX">Reason for Return</span>
                    <ol className="bGs01 dyN poA bdX">
                      <li className="active">Reason for Return</li>
                      <li>Simple Remorse</li>
                      <li>Quality Dissatisfaction</li>
                      <li>Damage and Product defects</li>
                      <li>Wrong Delivery</li>
                      <li>Delivery Delay</li>
                    </ol>
                  </div>
                  <input
                    type="button"
                    defaultValue="Request"
                    className="utMm18 popUpBtn gs01 bBs03"
                    data-popup="requestPopup"
                  />
                  <input
                    type="button"
                    defaultValue="Close"
                    className="utMm18 gs01 bBs04"
                  />
                </div>
              </div>
            </div>
          </section>
          <input type="button" defaultValue="top" className="dyB" />
        </>
    );
}