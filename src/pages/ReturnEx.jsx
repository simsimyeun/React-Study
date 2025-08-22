import React from 'react';
import SideNav from '../components/sideNav';

export default function ReturnEx() {
    return(
        <>
          <section className="fContainer">
            <SideNav sideTab ="footerB" />
            <div className="reEx">
              <a className="utMm16 gs05 dyB poR poSB">Back</a>
              <h2 className="utBd72 bls03">Returns &amp; Exchanges</h2>
              <ul>
                <li>
                  <h3 className="utLt36 gs05">Returns &amp; Exchanges</h3>
                  <p className="utLt22">
                    We allow merchandise to be returned within 14 days of the receipt of
                    the merchandise, provided that the merchandise is in the same
                    condition as when delivered; the item must also be determined by us
                    to be saleable upon inspection.
                  </p>
                  <p className="utLt22">
                    If, based on our own assessment, we deem the returned product not to
                    be in saleable condition nor in the same condition as delivered to
                    you, we are under no obligation to agree to accept the product back
                    for return nor to provide any refund.
                  </p>
                  <p className="utLt22">
                    In the case of all returns, we will charge a restocking fee of at
                    least 10% of the original purchase price of the item being returned.
                    We reserve the right to charge a higher restocking fee based on the
                    condition of the returned product.
                  </p>
                  <p className="utLt22">
                    Additionally, the purchaser will be responsible for the costs
                    associated with transporting the product back to one of our
                    facilities for all returns, except in cases of even exchanges or in
                    instances where a product is received in damaged condition. The
                    original delivery fee is non-refundable.
                  </p>
                </li>
                <li className="bdX">
                  <h4 className="utLt26">
                    The following items are not eligible for return:
                  </h4>
                  <p className="utLt22">
                    Custom Orders : Custom orders are made to your individual
                    specifications and, therefore, are not eligible for return or
                    exchange.
                  </p>
                  <p className="utLt22">
                    Mattresses : Due to federal and state regulations, we will not
                    accept returns for any mattresses not covered by our Sleep Promise
                    agreement.
                  </p>
                  <p className="utLt22">
                    “As-Is” AND “Final Sales” : Items sold in “as-is” condition are
                    generally sold at a generous discount and, therefore, are not
                    returnable. Such sales are considered “final sale”.
                  </p>
                </li>
                <li>
                  <h3 className="utLt36 gs05">
                    You Would Like to Return/Exchange Your Item to a Store
                  </h3>
                  <p className="utLt22">
                    If you would like to return your product to one of our Scandinavian
                    Designs or Dania Furniture stores, the best way to expedite the
                    process is to contact us at (844) 722-6347.
                  </p>
                </li>
                <li>
                  <h3 className="utLt36 gs05">Refunds</h3>
                  <p className="utLt22">
                    Refunds will be sent to your original method of payment. Please
                    allow 7-10 business days from our receipt of your item to process
                    your refund. The amount of the refund will be the original purchase
                    price less the original delivery fee and any restocking or return
                    delivery fees as the case may be.
                  </p>
                </li>
                <li>
                  <h3 className="utLt36 gs05">Contact us</h3>
                  <p className="utLt22">
                    If you purchased from one of our stores : Please contact the store
                    where you made the purchase.
                  </p>
                  <p className="utLt22">
                    If you made a purchase from our website : Online Orders Only Call:
                    (844) 722-6347
                  </p>
                  <p className="utLt22">Or, fill out the form below to contact us:</p>
                </li>
              </ul>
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