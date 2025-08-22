import React from 'react';
import SideNav from '../components/sideNav';

export default function WarrantyInFo() {
    return(
        <>
          <section className="fContainer">
            <SideNav sideTab ="footerB" />
            <div className="warrantyInfo">
              <a className="utMm16 gs05 dyB poR poSB">Back</a>
              <h2 className="utBd72 bls03">Warranty Information</h2>
              <p className="utLt22">
                Most merchandise comes with a manufacturer's warranty which takes
                precedence over any other warranty. If the manufacturer does not provide
                a warranty or the manufacturer's warranty is less than one year, we
                provide the original retail purchaser with a one-year warranty against
                manufacturer defects. This warranty is guaranteed provided the products
                are subject to normal wear and tear, are used for their original
                purpose, and are not modified in any way. Some materials such as wood
                and wood veneer are natural materials and variations are characteristic.
                Natural materials are also subject to color changes to the environment.
                Variations of this nature are not covered under our warranty. The
                one-year warranty will not apply if issues arise during
                self-installation of items with electrical components. It is the
                responsibility of the purchaser to arrange for and pay for returning the
                items subject to a warranty claim to either the manufacturer or to us.
              </p>
              <ul className="utLt22 bls04">
                <li>
                  You can call us directly at{" "}
                  <a href="tel:18447226347">1-844-722-6347.</a>
                </li>
                <li>
                  Regular business hours : Everyday 7:00 AM - 6:00 PM Pacific Time
                </li>
                <li>
                  Phone: <a href="tel:18447226347">(844) 722-6347</a>
                </li>
                <li>Or Contact Us form below</li>
              </ul>
              <p className="utLt22">
                We do our best to return all correspondence within one business day but
                if you have a time sensitive matter, we suggest that you call us during
                regular business hours for immediate attention.
              </p>
              <form>
                <fieldset>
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
                  <ul>
                    <li>
                      <label htmlFor="Name" className="utBd26 gs09">
                        Name
                      </label>
                      <input
                        type="text"
                        placeholder="Enter your name"
                        id="Name"
                        className="utBd20"
                      />
                    </li>
                    <li>
                      <label htmlFor="Email" className="utBd26 gs09">
                        Email
                      </label>
                      <input
                        type="text"
                        placeholder="Enter your email address"
                        id="Email"
                        className="utBd20"
                      />
                    </li>
                    <li>
                      <label htmlFor="messageBox" className="utBd26 gs09">
                        Message
                      </label>
                      <textarea
                        rows={5}
                        id="messageBox"
                        placeholder="Enter your message"
                        className="utBd20 bls04 wFull bdX"
                        defaultValue={""}
                      />
                    </li>
                  </ul>
                  <input
                    type="button"
                    defaultValue="SEND"
                    data-popup="sendPopups"
                    className="utBd20 leafBtnA popUpBtn flR"
                  />
                </fieldset>
              </form>
            </div>
          </section>
          <input type="button" defaultValue="top" className="dyB" />
        </>

    )
}