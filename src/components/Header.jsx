import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router';
// const arr = ['홈', '소개']
export default function Header() {
    const [panel, setPanel] = useState(false);
    // const [isLoggedIn, setIsLoggedIn] = useEffect(false);
    
    const loggedInHandle = async(e) => {
        e.preventDefault(); 

        try {
          const res = await fetch('http://localhost:8001/signIn/check', {
            method: 'GET',
            credentials: 'include',
        });
        const state = await res.json();
      
            if(state.state && state.result === true){
              window.location.href = '/myPage';
            }else{
              window.location.href = '/signInUp';
            }
        }catch(error){
          window.location.href = '/signInUp';
        }
    };

    return (
        <>
            { panel && 
            // <div id="searchPanel" className={"utRr20 dyN bdX wFull txtC " + (panel ? 'active' : '')}>
            <div id="searchPanel" className={"utRr20 dyN bdX wFull txtC active"}>
                <input type="search" placeholder="Search" className="utRr20 mgn0A bdX" title="search"/>
                <input type="submit" value="searchKeyword" className="poA bdX txBg"/>
                <button className="closedBtn bdX txBg" onClick={()=>setPanel(prev => !prev)}>close</button>
            </div>
            }

            <header className="wFull bGs01">
            {/* {arr.map((data) => <li>{data}</li>)} */}
            <ol className="utBd16 hRollBan txtC gs01">
                <li>SOME PRODUCTS ARE IN LIMITED SUPPLY: CONTACT A STORE TO LEARN MORE ABOUT BEST LOCAL AVAILABILITY.</li>
                <li>CUSTOM YOUR OWN FURNITURE WITH OUR STORE'S BEST FURNITURE!</li>
            </ol>
            <div className="bBe">
                <ul className="utMm16 txtR">
                    <li><Link to="/findAStore" className="gs09">Find a Store</Link></li>
                    <li><Link to="/faq" className="gs09">FAQ</Link></li>
                </ul>
            </div>
            <div className="dyF bdX">
                <button className="mui bgT">
                    <span />
                    <span />
                    <span />
                </button>
                <h1><Link to="/" className="dyB txBg">DANIA</Link></h1>
                <nav className="bGs01 bdX">
                    <ul className="utMm18 poR">
                        <li>
                            <u>Furniture</u>
                            <ol className="utMm14 bdX">
                                <li><NavLink to="/furniture/sofa">Sofa</NavLink></li>
                                <li><NavLink to="/furniture/seating">Seating</NavLink></li>
                                <li><NavLink to="/furniture/table">Tables</NavLink></li>
                                <li><NavLink to="/furniture/storage">Storage</NavLink></li>
                                <li><NavLink to="/furniture/bed">Bed</NavLink></li>
                            </ol>
                        </li>
                        <li>
                            <u>Decor</u>
                            <ol className="utMm14 bdX">
                                <li><NavLink to="/decor/lighting">Lighting</NavLink></li>
                                <li><NavLink to="/decor/rug">Rug</NavLink></li>
                                <li><NavLink to="/decor/tableTop">Table Top</NavLink></li>
                            </ol>
                        </li>
                        <li>
                            <NavLink to="/care/cares">Care</NavLink>
                        </li>
                        <li>
                            <NavLink to="/collection">Collection</NavLink>
                        </li>
                    </ul>
                </nav>
                <input type="button" defaultValue="accountNav" className="accountNav dyB poR txBg" />
                <ul className="bGs01 dyF bdX">
                    <li data-panel="searchPanel">
                        <input type="button" defaultValue="search" className="txBg" onClick={()=>setPanel(prev => !prev)} />
                    </li>
                    <li>
                        <Link
                          to="#" className="dyB bdX txBg"
                           onClick={loggedInHandle}>account</Link>
                    </li>
                    {/* <li>
                        {isLoggedIn ? (
                          <Link to="/myPage" className="dyB bdX txBg">account</Link>
                        ) : (
                          <Link to="/signInUp" className="dyB bdX txBg">account</Link>
                        )}
                    </li> */}
                    <li><Link to="/myWish" className="dyB bdX txBg">heart</Link></li>
                    <li data-panel="cartPanel" className="poR">
                        <input type="button" defaultValue="cart" className="txBg" />
                        <sup className="utMm10 poA gs01">99</sup>
                    </li>
                    <li>
                        <img src="images/bul_search_close.png" alt="closeBtn" />
                    </li>
                </ul>
            </div>
        </header>
        
        </>
    );
}

