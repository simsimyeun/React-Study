import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import SideNav from '../components/sideNav';
import Popup from '../components/Popup';


export default function MyPage() {
  // const navigate = useNavigate();

  //  useEffect(() => {
  //   const checkLogin = async() => {
  //     try {
  //       const res = await fetch('http://localhost:8001/signIn/check', {
  //         method: 'GET',
  //         credentials: 'include',
  //       });
  //       const state = await res.json();

  //       if (!(state.state && state.result === true)) {
  //         navigate('/signInUp');
  //       }
  //     } catch (error) {
  //       navigate('/signInUp');
  //     }
  //   };

  //   checkLogin();
  // }, [navigate]);

    const [userPopup, setUserPopup] = useState(false);
    // const [userPopup, setUserPopup] = useState(false);

    const [userInfo, setUserInfo] = useState({
      firstName: '',
      lastName: '',
      phone: '',
      address: '',
      addressDetail: '',
      postalCode: ''
    });

    useEffect(() => {
      fetch('http://localhost:8001/users', {
        method: 'GET',
        credentials: 'include'
      })
        .then(res => res.json())
        .then(data => {
          if (data.state && data.result && data.data) {
            setUserInfo(data.data);
          }
        });
    }, []);

    const changeHandler = (e) => {
      const { id, value } = e.target;
      if((id === 'phone' || id === 'postalCode') && /[^0-9]/.test(value)){
        return;
      }
      setUserInfo(prev => ({ ...prev, [id]: value }));
    };

    const userInfoSave = async() => {
      try {
        const { email, ...updataUserInfo } = userInfo;
        const res = await fetch('http://localhost:8001/users/update', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include',
          body: JSON.stringify(updataUserInfo),
        });
      
        const data = await res.json();
        console.log(userInfo)
        console.log(data);
        if(data.state && data.result === true){
          setUserPopup(true);
        }else{
          setUserPopup(false);
        }
        }catch(error){
          console.error(error);
        }
      };

    return(
        <>
          <section className="myContainer">
            <SideNav sideTab ="user" />
            <div>
              <h2 className="utBd72 bs03">My Preferences</h2>
              <form>
                <fieldset>
                  <legend className="utLt36 gs05 dyB bdX">Personal Information</legend>
                  {userPopup && (
                    <Popup
                      id="save1Popups"
                      message="Save Complete!"
                      onClose={() => setUserPopup(false)}
                      onConfirm={() =>{setUserPopup(false);}}
                    />
                  )}
                  {/* <div id="save1Popups">
                    <div>
                      <input type="button" defaultValue="close" className="closeBtn" />
                      <span className="utLt36">Save Complete!</span>
                      <input
                        type="submit"
                        defaultValue="OK"
                        className="utBd20 closeBtn okBtn"
                      />
                    </div>
                  </div> */}
                  <ul>
                    <li className="poR">
                      <label htmlFor="firstName" className="utBd26 gs09">
                        First Name
                      </label>
                      <input
                        type="text"
                        value={userInfo.firstName}
                        onChange={changeHandler}
                        id="firstName"
                        className="utBd20"
                      />
                    </li>
                    <li className="poR">
                      <label htmlFor="lastName" className="utBd26 gs09">
                        Last Name
                      </label>
                      <input
                        type="text"
                        value={userInfo.lastName}
                        onChange={changeHandler}
                        id="lastName"
                        className="utBd20"
                      />
                    </li>
                    <li className="poR">
                      <label htmlFor="phone" className="utBd26 gs09">
                        Phone
                      </label>
                      <input
                        type="tel"
                        value={userInfo.phone}
                        onChange={changeHandler}
                        id="phone"
                        inputMode="numeric"
                        maxLength={11}
                        className="utBd20 numberOnly"
                      />
                    </li>
                    {/* <li className="poR">
                      <label htmlFor="userPW" className="utBd26 gs09">
                        Password
                      </label>
                      <input
                        type="password"
                        defaultValue={1234567890}
                        id="userPW"
                        className="utBd20"
                        readOnly
                      />
                      <input
                        type="button"
                        defaultValue="visible"
                        className="toggleVisible"
                      />
                    </li> */}
                  </ul>
                  <div>
                    <label className="utBd26 gs09">Shipping Address</label>
                    <input
                      type="text"
                      id="address"
                      value={userInfo.address}
                      onChange={changeHandler}
                      className="utBd20"
                      title="state"
                    />
                    <input
                      type="text"
                      id="addressDetail"
                      value={userInfo.addressDetail}
                      onChange={changeHandler}
                      className="utBd20"
                      title="detailed address"
                    />
                    <input
                      type="text"
                      id="postalCode"
                      value={userInfo.postalCode}
                      onChange={changeHandler}
                      inputMode="numeric"
                      maxLength={6}
                      className="utBd20 numberOnly"
                      title="zip code"
                    />
                  </div>
                  <input
                    type="button"
                    defaultValue="SAVE"
                    // data-popup="save1Popups"
                    onClick={userInfoSave}
                    className="utBd20 leafBtnA popUpBtn flR"
                  />
                </fieldset>
              </form>
              <form>
                {/* <div id="save2Popups">
                  <div>
                    <input type="button" defaultValue="close" className="closeBtn" />
                    <span className="utLt36">Save Complete!</span>
                    <input
                      type="submit"
                      defaultValue="OK"
                      className="utBd20 closeBtn okBtn"
                    />
                  </div>
                </div> */}
                <fieldset>
                  <ul>
                    <li className="poR">
                      <label htmlFor="currentPW" className="utBd26 gs09">
                        Current Password
                      </label>
                      <input
                        type="password"
                        placeholder="Enter a your current password"
                        id="currentPW"
                        className="utBd20"
                        required=""
                      />
                      <input
                        type="button"
                        defaultValue="visible"
                        className="currentVisible"
                      />
                    </li>
                    <li className="poR">
                      <label htmlFor="newPW" className="utBd26 gs09">
                        New Password
                      </label>
                      <input
                        type="password"
                        placeholder="Enter a your new password"
                        id="newPW"
                        className="utBd20"
                        required=""
                      />
                      <input
                        type="button"
                        defaultValue="visible"
                        className="newVisible"
                      />
                    </li>
                    <li className="poR">
                      <label htmlFor="confirmPW" className="utBd26 gs09">
                        Confirm New Password
                      </label>
                      <input
                        type="password"
                        placeholder="Enter a your new password"
                        id="confirmPW"
                        className="utBd20"
                        required=""
                      />
                      <input
                        type="button"
                        defaultValue="visible"
                        className="confirmVisible"
                      />
                    </li>
                  </ul>
                  <input
                    type="button"
                    defaultValue="SAVE"
                    data-popup="save2Popups"
                    className="utBd20 leafBtnA flR"
                  />
                </fieldset>
              </form>
            </div>
          </section>
          <input type="button" defaultValue="top" className="dyB" />
        </>
    );
}