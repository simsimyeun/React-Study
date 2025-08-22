import React from 'react';
import SideNav from '../components/sideNav';

export default function DeliveryTC() {
    return(
        <>
          <section className="fContainer">
            <SideNav sideTab ="footerA" />
            <div className="delivery">
              <a className="utMm16 gs05 dyB poR poSB">Back</a>
              <h2 className="utBd72 bls03">Delivery Terms &amp; Conditions</h2>
              <ul>
                <li>
                  <h3 className="utLt36 gs05">Prior to Delivery</h3>
                  <p className="utLt22">
                    You will receive a confirmation phone call, text, and email 2 - 3
                    days before your delivery date with your 3-hour delivery window. You
                    must respond to one of these to confirm your appointment.
                  </p>
                  <p className="utLt22">
                    Please take these steps to ensure a smooth delivery:
                  </p>
                  <ul className="utLt22 bdX">
                    <li className="poR poSB bdX">
                      It is the customer's responsibility to ensure the driveway and
                      sidewalks are clear prior to the arrival of the delivery team. If
                      it is not clear or safe, the delivery team will not be able to
                      complete the delivery.
                    </li>
                    <li className="poR poSB bdX">
                      Make sure your new furniture will fit by measuring the space it
                      will occupy.
                    </li>
                    <li className="poR poSB bdX">
                      Clear the placement area and a pathway from the point of entry to
                      the placement area. The Delivery Team will not move existing
                      furniture.
                    </li>
                    <li className="poR poSB bdX">
                      Notify the Scheduling Team of anything unique about the delivery
                      site, such as:
                      <ul>
                        <li>- Stairs or elevators (interior and exterior).</li>
                        <li>
                          - Access restrictions: steep driveways, narrow streets,
                          overhanging trees, alley access, gate codes, guard check-in,
                          etc.
                        </li>
                        <li>
                          - Narrow doorways, tight corners, banisters, etc. between
                          point of entry and placement area.
                        </li>
                        <li>
                          - Distance from loading zone to point of entry greater than 50
                          feet.
                        </li>
                        <li>
                          - Permits, COI's, HOA authorizations, vaccine requirements,
                          etc. required to deliver to the property.
                        </li>
                      </ul>
                      It is the customer's responsibility to arrange for any special
                      permissions prior to delivery. Some site factors may require an
                      additional charge, so please review them with us in advance!
                    </li>
                  </ul>
                </li>
                <li>
                  <h3 className="utLt36 gs05">On Delivery Day</h3>
                  <p className="utLt22">
                    Your Delivery Team will call you when they are on the way. An adult
                    (18 years or older) must be present to receive your delivery.
                  </p>
                  <p className="utLt22">
                    Please check your order carefully upon delivery and alert the
                    Delivery Team to any damage. The Delivery Team will note any damage
                    on your delivery receipt and coordinate with our staff to make it
                    right.
                  </p>
                </li>
                <li>
                  <h3 className="utLt36 gs05">
                    Canceled, Rescheduled, or MIissed Deliveries
                  </h3>
                  <p className="utLt22">
                    Reschedules made after your delivery time frame has been scheduled
                    will incur a rescheduling fee, starting at $49. If you are not at
                    home at the time of your agreed-upon delivery time frame, you will
                    incur the expense of the original delivery fee and be charged for a
                    second delivery.
                  </p>
                  <p className="utLt22">
                    If we need to reschedule your delivery due to factors beyond our
                    control (e.g., snow/adverse weather conditions, power outages,
                    severe traffic problems), you will be contacted to reschedule to the
                    earliest available time and no additional fees will be charged for
                    this change.
                  </p>
                </li>
                <li className="utLt36 gs05">
                  Please contact Customer Care with any delivery questions!
                  <br />
                  <a href="tel:18447226347" className="dyB txtL">
                    (844) 722-6347
                  </a>
                </li>
              </ul>
            </div>
          </section>
          <input type="button" defaultValue="top" className="dyB" />
        </>

    )
}