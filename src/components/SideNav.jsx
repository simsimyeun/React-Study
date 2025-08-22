import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';

const sideTabData = {
        user: [
          { label: 'Lists', to: '/myWish' },
          { label: 'Order History', to: '/orderHistory' },
          { label: 'Preferences', to: '/myPage' },
          { label: 'LogOut', action: 'logout' }
        ],
        footerA: [
          { label: 'Privacy Policy', to: '/privacyPolicy' },
          { label: 'Terms of Service', to: '/termsOfS' },
          { label: 'Delivery Terms & Conditions', to: '/deliveryTC' }
        ],
        footerB: [
          { label: 'Shipping Information', to: '/shippingInFo' },
          { label: 'Returns & Exchanges', to: '/returnEx' },
          { label: 'Warranty Information', to: '/warrantyInFo' }
        ]
    };

export default function SideNav({sideTab}) {
    const navigate = useNavigate();
    
    // const firstName = localStorage.getItem('firstName');
    // const lastName = localStorage.getItem('lastName');

    const [userName, setUserName] = useState('');

    useEffect(() => {
      if(sideTab === 'user'){
        fetch('http://localhost:8001/users', {
          credentials: 'include',
          headers: { "Content-Type": "application/json" },
          method: 'GET'
        })
          .then(res => res.json())
          .then(data => {
            const user = data.data;
            if(user && user.firstName && user.lastName){
              setUserName(`${user.firstName} ${user.lastName}`);
            }
          })
      }
    }, []);

    // const logout = () =>{
    //     localStorage.setItem('isLoggedIn', 'false');
    //     setIsLoggedIn(false);
    //     navigate('/');
    // }
    const logout = () =>{
        fetch('http://localhost:8001/logout', 
            {
            credentials: 'include',
            headers: {"Content-Type": "application/json"},
            method: 'POST'
          })
          .then((response) => response.json())
          .then((state) => {
            console.log(state);
            if(state.state){
              // localStorage.setItem('isLoggedIn', 'false');
              navigate('/');
            }
          })
    };

    const sideInfo = sideTabData[sideTab] || []

    return(
        <>  
            <aside className="sideNav">
              {sideTab === 'user' && (
                <strong className="pwbL52 bs04 dyB">{userName}</strong>
                // <strong className="pwbL52 bs04 dyB">{`${firstName} ${lastName}`}</strong>
                // <strong className="pwbL52 bs04 dyB">이름</strong>
              )}
              <ul className="pwbL30 gs05">
                {sideInfo.map((item, idx) => {
                  if(item.action === 'logout') {
                    return (
                      <li key={idx}>
                        <button onClick={logout} className="dyB txtL">{item.label}</button>
                      </li>
                    );
                  }else{
                    return (
                      <li key={idx}>
                        <Link to={item.to} className="dyB txtL">{item.label}</Link>
                      </li>
                    );
                  }
                })}
              </ul>
            </aside>
            {/* <aside className="sideNav">
                <strong className="pwbL52 bs04 dyB">youngeun Bae</strong>
                <ul className="pwbL30 gs05">
                    <li><Link to="/myWish" className="dyB txtL">Lists</Link></li>
                    <li><Link to="/orderHistory" className="dyB txtL">Order History</Link></li>
                    <li><Link to="/myPage" className="dyB txtL">Preferences</Link></li>
                    <li><button onClick={logout} className="dyB txtL">LogOut</button></li>
                </ul>
            </aside> */}
        </>
    )
}