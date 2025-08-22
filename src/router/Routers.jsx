import React from 'react';
import { Route, Routes } from 'react-router';
import List from '../components/List';
import Main from '../pages/Main';
import About from '../pages/About';
import Root from '../pages/Root';
import Sofa from '../pages/Sofa';
import Seating from '../pages/Seating';
import Table from '../pages/Table';
import Storage from '../pages/Storage';
import Bed from '../pages/Bed';
import Lighting from '../pages/Lighting';
import Rug from '../pages/Rug';
import TableTop from '../pages/TableTop';
import Care from '../pages/Care';
import Collection from '../pages/Collection';
import Karsten from '../pages/Karsten';
import Holfred from '../pages/Holfred';
import Mondiana from '../pages/Mondiana';
import SignInUp from '../pages/SignInUp';
import MyPage from '../pages/MyPage';
import MyWish from '../pages/MyWish';
import Custom from '../pages/Custom';
import FAQ from '../pages/FAQ';
import ShippingInFo from '../pages/ShippingInFo';
import ReturnEx from '../pages/ReturnEx';
import WarrantyInFo from '../pages/WarrantyInFo';
import FindAStore from '../pages/FindAStore';
import AboutUs from '../pages/AboutUs';
import OurStory from '../pages/OurStory';
import ContactUs from '../pages/ContactUs';
import PrivacyP from '../pages/PrivacyP';
import TermsOfS from '../pages/TermsOfS';
import DeliveryTC from '../pages/DeliveryTC';
import OrderHistory from '../pages/OrderHistory';

export default function Routers() {
    return (
        <Routes>
            <Route element={<Root />}>
                <Route path="/findAStore" element={<FindAStore/>} />
                <Route path="/faq" element={<FAQ/>} />
                <Route path="/" element={<Main />} />
                <Route path="/furniture" element={<List listName="furniture" />}>
                    <Route path="sofa" element={<Sofa/>} />
                    <Route path="seating" element={<Seating/>}/>
                    <Route path="table" element={<Table/>}/>
                    <Route path="storage" element={<Storage/>}/>
                    <Route path="bed" element={<Bed/>}/>
                </Route>
                <Route path="/decor" element={<List listName="decor" />}>
                    <Route path="lighting" element={<Lighting/>}/>
                    <Route path="rug" element={<Rug/>}/>
                    <Route path="tableTop" element={<TableTop/>}/>
                </Route>
                <Route element={<List listName="care" />}>
                    <Route path="/care/cares" element={<Care/>}/>
                </Route>
                <Route path="/collection" element={<Collection />}/>
                <Route path="/CList" element={<List listName="CList" />}>
                    <Route path="karsten" element={<Karsten/>}/>
                    <Route path="holfred" element={<Holfred/>}/>
                    <Route path="mondiana" element={<Mondiana/>}/>
                </Route>

                <Route path="/signInUp" element={<SignInUp />} />
                <Route path="/myPage" element={<MyPage/>} />
                <Route path="/myWish" element={<MyWish/>} />
                <Route path="/orderHistory" element={<OrderHistory/>} />
                {/* <Route path="/cart" element={<CartPanel/>} /> */}

                <Route path="/customOrder" element={<Custom />} />
                <Route path="/shippingInFo" element={<ShippingInFo/>}/>
                <Route path="/returnEx" element={<ReturnEx/>}/>
                <Route path="/warrantyInFo" element={<WarrantyInFo/>}/>
            
                <Route path="/about" element={<AboutUs/>} />
                <Route path="/ourStory" element={<OurStory/>} />
                <Route path="/contactUs" element={<ContactUs/>} />
                <Route path="/privacyPolicy" element={<PrivacyP/>} />
                <Route path="/termsOfS" element={<TermsOfS/>} />
                <Route path="/deliveryTC" element={<DeliveryTC/>} />
            </Route>
        </Routes>
    );
}

