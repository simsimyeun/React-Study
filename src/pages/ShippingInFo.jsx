import React from 'react';
import SideNav from '../components/sideNav';

export default function ShippingInFo() {
    return(
        <>
          <section className="fContainer">
            <SideNav sideTab ="footerB" />
            <div className="shipInfo">
              <a className="utMm16 gs05 dyB poR poSB">Back</a>
              <h2 className="utBd72 bls03">Shipping Information</h2>
              <p className="utLt22 bBe wFull bdX">
                We are only able to ship products when available in your nearest
                Distribution Center (DC). When you input your zip or postal code into
                our tracker, it allows us to see which items are available to reach you
                from your nearest DC. Some products will be ineligible to ship to your
                location based on availability in your nearest DC. We are not able to
                ship items from a split shipment, which includes products available in
                your nearest DC and a further DC. Some items may become available in
                your DC over time.
              </p>
              <ul className="utLt22">
                <li>
                  To see shipping options, just add the items you'd like to purchase to
                  your cart. Once items have been added, go to your cart and enter your
                  zip code in the Shipping Rates Calculator to see the shipping rates
                  available in your location.
                </li>
                <li>
                  Orders consisting only of small parcels (lighting, accessories, etc.)
                  most often ship within 1 week of placing the order.
                </li>
                <li>
                  Shipping time for furniture orders sometimes depends on your location.
                  When you place your order, our Customer Care team will contact you to
                  finalize delivery arrangements.
                </li>
              </ul>
              <ol className="dyF">
                <li className="bBe txtC">
                  <h3 className="gs01 bdX">
                    <strong className="utBd26 dyB">Ship to Store</strong>
                    <span className="utLt18 dyB">(available at select locations)</span>
                  </h3>
                  <ul className="utLt18 bls08">
                    <li>Loading assistance</li>
                    <li>No assembly included</li>
                    <li>No packaging removed</li>
                  </ul>
                  <span className="utLt18 bls08">Always</span>
                  <strong className="utBd42 bls04 dyB">F R E E</strong>
                </li>
                <li className="bBe txtC">
                  <h3 className="gs01 bdX">
                    <strong className="utBd26 dyB">Small Parcel</strong>
                    <span className="utLt18 dyB">(lighting, accessories, rugs)</span>
                  </h3>
                  <ul className="utLt18 bls08">
                    <li>Delivered to your door</li>
                    <li>No assembly included</li>
                    <li>No packaging removed</li>
                  </ul>
                  <span className="utLt18 bls08">Starting at</span>
                  <strong className="utBd42 bls04 dyB">$ 15</strong>
                </li>
                <li className="bBe txtC">
                  <h3 className="gs01 bdX">
                    <strong className="utBd26 dyB">Standard Delivery</strong>
                    <span className="utLt18 dyB">(100+ miles from our stores)</span>
                  </h3>
                  <ul className="utLt18 bls08">
                    <li>Delivered inside home</li>
                    <li>No assembly included</li>
                    <li>No packaging removed</li>
                  </ul>
                  <span className="utLt18 bls08">Starting at</span>
                  <strong className="utBd42 bls04 dyB">$ 300</strong>
                </li>
                <li className="bBe txtC">
                  <h3 className="gs01 bdX">
                    <strong className="utBd26 dyB">Deluxe Delivery</strong>
                    <span className="utLt18 dyB">(within 100 miles of our stores)</span>
                  </h3>
                  <ul className="utLt18 bls08">
                    <li>Delivered to any room</li>
                    <li>Assembly included*</li>
                    <li>Packaging removed</li>
                  </ul>
                  <span className="utLt18 bls08">Starting at</span>
                  <strong className="utBd42 bls04 dyB">$ 149</strong>
                </li>
              </ol>
              <p className="utLt22">
                *Please note, some items include an additional assembly fee.
              </p>
              <p className="utLt22">
                Deluxe delivery fees will increase for shipping addresses that are
                approximately 100 city miles or more from store locations. Enter your
                zip code before checking out or contact your local store to confirm the
                corresponding zone for your zip code.
              </p>
              <ul>
                <li className="utLt22">
                  If you have delivery-related questions, please contact us using the
                  following information to determine the best course of action:
                </li>
                <li>
                  <h3 className="utLt36 gs05">Store Purchases</h3>
                  <p className="utLt22 bls04">
                    Please contact the store where you made your purchase.
                  </p>
                </li>
                <li>
                  <h3 className="utLt36 gs05">Online Orders Only</h3>
                  <p className="utLt22 bls04">
                    Call : <a href="tel:18447226347">(844) 722-6347</a> OR Email :{" "}
                    <a href="mailto:hello@daniafurniture.com">
                      hello@daniafurniture.com
                    </a>
                  </p>
                </li>
                <li>
                  <h3 className="utLt36 gs05">Estimated Shipping and Delivery</h3>
                  <p className="utLt22 bls04">
                    We quote estimated times of arrival as accurately as possible.
                    However, some orders may be delayed beyond our quoted time due to
                    unforeseen circumstances. We are unable to discount due to
                    production or shipping delays.
                  </p>
                </li>
                <li>
                  <h3 className="utLt36 gs05">Delivery To Your Home</h3>
                  <p className="utLt22 bls04">
                    Before delivery of your product, there are a set of simple steps
                    that can be taken to ensure a smooth and efficient delivery,
                    including measuring your space in advance, and clearing a path for
                    delivery.
                  </p>
                </li>
                <li>
                  <h3 className="utLt36 gs05">Rescheduled deliveries</h3>
                  <p className="utLt22 bls04">
                    Reschedules made after your delivery time-frame has been scheduled
                    will incur a rescheduling fee, starting at $49. Please Note: If you
                    are not at home at the time of your agreed-upon delivery time-frame,
                    you will incur the expense of the original delivery fee, and be
                    charged for a second delivery.
                  </p>
                </li>
              </ul>
            </div>
          </section>
          <input type="button" defaultValue="top" className="dyB" />
        </>

    )
}