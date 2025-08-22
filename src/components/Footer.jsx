import React from 'react';
import { Link } from 'react-router';

export default function Footer() {
    return (
        <footer className="bdX">
          <div>
            <h2><Link to="/" className="dyB txBg">DANIA</Link></h2>
            <ol>
              <li><Link to="https://www.facebook.com/daniadesign" className="dyB txBg">facebook</Link></li>
              <li><Link to="https://kr.pinterest.com/daniafurniture/" className="dyB txBg">pinterest</Link></li>
              <li><Link to="https://www.instagram.com/daniafurniture/" className="dyB txBg">insta</Link></li>
              <li><Link to="https://www.linkedin.com/" className="dyB txBg">linkdin</Link></li>
            </ol>
          </div>
          <div className="bdX">
            <h3 className="utBd20 poR bdX gs10">Support</h3>
            <ol className="utMm16 gs11">
              <li><Link to="/customOrder">Custom</Link></li>
              <li><Link to="/care/cares">Care</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/shippingInFo">Shipping Information</Link></li>
              <li><Link to="/returnEx">Returns & Exchanges</Link></li>
              <li><Link to="/warrantyInFo">Warranty Information</Link></li>
            </ol>
            <h3 className="utBd20 poR bdX gs10">Company</h3>
            <ol className="utMm16 gs11">
                <li><Link to="/findAStore">Find a Store</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/ourStory">Our Story</Link></li>
                <li><Link to="/contactUs">Contact Us</Link></li>
                <li><Link to="/privacyPolicy">Privacy Policy</Link></li>
                <li><Link to="/termsOfS">Terms of Service</Link></li>
                <li><Link to="/deliveryTC">Delivery Terms & Conditions</Link></li>
            </ol>
          </div>
          <cite className="utMm16 wFull flR gs11">© 2023 Dania Furniture.</cite>
        </footer>
    );
}

