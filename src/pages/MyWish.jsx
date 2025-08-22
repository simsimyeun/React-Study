import React from 'react';
import SideNav from '../components/sideNav';

export default function MyWish() {
    return(
        <>
          <section className="wishContainer">
            <SideNav sideTab ="user" />
            <div>
              <h2 className="utBd72 bs03">My Wish List</h2>
              <div className="emptyList gs04 dyN">
                <strong className="utBd52 dyB">This List is Empty</strong>
                <a href="list_01_sofa_1.html" className="utMm18 borLearnBtnA txtL">
                  Shop Now
                </a>
              </div>
              <div className="haveList active">
                <small className="utLt22 gs09 dyN bdX">
                  <span>1</span> ITEM
                </small>
                <ul>
                  <li className="poR bdX">
                    {/* <div id="deletePopup">
                      <div>
                        <input
                          type="button"
                          defaultValue="close"
                          className="closeBtn"
                        />
                        <span className="utLt36">Are you sure remove favorite?</span>
                        <input
                          type="button"
                          defaultValue="OK"
                          className="utBd20 closeBtn okBtn"
                        />
                      </div>
                    </div> */}
                    <a href="detail_01_Sofa05.html" className="dyB">
                      <img
                        src="images/list_01_sofa_05.jpg"
                        alt="Jaden Right Chaise Sectional"
                        className="dyBFull"
                      />
                      <b className="pwbL18 gs10 dyB txtL">
                        Jaden Right Chaise Sectional
                      </b>
                      <mark className="utBd14 dyB gs06 txtL">$2,699.00</mark>
                    </a>
                    <input
                      type="button"
                      defaultValue="delete"
                      data-popup="deletePopup"
                      className="popUpBtn flR bdX txBg"
                    />
                    <input
                      type="button"
                      defaultValue="cart"
                      data-panel="cartPanel"
                      className="flR bdX txBg"
                    />
                  </li>
                </ul>
              </div>
            </div>
          </section>
          <input type="button" defaultValue="top" className="dyB" />
        </>
    );
}