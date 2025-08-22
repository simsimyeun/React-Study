import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import Popup from '../components/Popup';
import SignInRegex from '../components/SignInRegex';
import SignUpRegex from '../components/SignUpRegex';
import PWVisible from '../components/PWVisible';

export default function SignInUp() {
    const navigate = useNavigate();
    const [moveAside, setMoveAside] = useState(false);
    const [forgotPW, setForgotPW] = useState(false);

    const [signInEmail, setSignInEmail] = useState('');
    const [signInPW, setSignInPW] = useState('');
    const [inPopup, setInPopup] = useState(false);
    const [inErrMsg, setInErrMsg] = useState({});

    const onSignIn =(e) => {
      e.preventDefault();
      SignInRegex({
        email: signInEmail,
        password: signInPW,
        setErrMsg: setInErrMsg,
        setPopup: setInPopup,
        navigate,
      });
    }

    const inputHandler = (e) => {
      const { name, value } = e.target;
      setSignUpData((prev) => ({
        ...prev,
        [name]: value,
      }));
    };

    const [signUpData, setSignUpData] = useState({
      firstName: '',
      lastName: '',
      email: '',
      password: ''
    });
    const [upPopup, setUpPopup] = useState(false);
    const [upErrMsg, setUpErrMsg] = useState({});
    const [upErrPopup, setUpErrPopup] = useState(false);

    const onSignUp =(e) => {
      e.preventDefault();
      SignUpRegex({signUpData, setUpErrMsg, setUpPopup, setUpErrPopup});
    }

    return(
        <>
            <section className="poR signContainer">
              {inPopup && (
                <Popup
                  message="The email or password you entered is incorrect!"
                  onClose={() => setInPopup(false)}
                />
              )}
              {upPopup && (
                <Popup
                  message="Thank you for signing up! Please complete your login!"
                  onClose={() => setUpPopup(false)}
                  onConfirm={() =>{
                    setUpPopup(false);
                    setMoveAside(true);
                  }}
                />
              )}
              {upErrPopup && (
                <Popup
                  message="This account already exists."
                  onClose={() => setUpErrPopup(false)}
                  onConfirm={() =>{
                    setUpErrPopup(false);
                  }}
                />
              )}
              <div className="dyF">
                    <div className={"moveAside gs01 bBs04 wFull txtC" + (moveAside ? ' active' : '')}>
                      <div>
                        <h2 className="utBd52">New Customer?</h2>
                        <p className="utBd20">
                          Create account to check order status, update billing information, or
                          review past orders.
                        </p>
                        <input
                          type="button"
                          defaultValue="SIGN UP"
                          className="leafBtnBor utBd20 signUpBtn bgT mgn0A"
                          onClick={()=>setMoveAside(false)}
                        />
                      </div>
                      <div>
                        <h2 className="utBd52">Already Signed up?</h2>
                        <p className="utBd20">
                          Sign in to check order status, update billing information, or review
                          past orders.
                        </p>
                        <input
                          type="button"
                          defaultValue="LOG IN"
                          className="leafBtnBor utBd20 logInBtn bgT mgn0A"
                          onClick={()=>setMoveAside(true)}
                        />
                      </div>
                    </div>
                <div className="signIn">
                  <form onSubmit={onSignIn}>
                    <fieldset className="bGs01 txtC">
                      <h2 className="utBd52 gs09">Log in to Your Account</h2>
                      <p className="utBd20 bls06">
                        Let's get to check order status, update billing information, or
                        review past orders.
                      </p>
                      <div>
                        <ul>
                          <li className="wFull poR">
                            <label htmlFor="accountEmail" className="utBd26 gs09 txtL">
                              Email
                            </label>
                            <input
                              type="email"
                              placeholder="Enter your email address"
                              id="accountEmail"
                              className="utBd20"
                              onChange={(e) => setSignInEmail(e.target.value)}
                              required=""
                            />
                            <span className="utLt18 rs03 dyB poA txtL"
                            style={{ display: inErrMsg.signInEmail ? 'block' : 'none' }}>
                              Please enter a valid email address: example@example.com
                            </span>
                          </li>
                          <li className="wFull poR">
                            <label htmlFor="accountPW" className="utBd26 gs09 txtL">
                              Password
                            </label>
                            <PWVisible
                                id="accountPW"
                                value={signInPW}
                                onChange={(e) => setSignInPW(e.target.value)}
                                placeholder="Enter your password"
                            />
                            <span className="utLt18 rs03 dyB poA txtL"
                            style={{ display: inErrMsg.signInPW ? 'block' : 'none' }}>
                              Please enter your password.
                            </span>
                          </li>
                          <li className="dyIB poR flL txtL">
                            <input type="checkbox" id="remember" name="remembercheck" />
                            <label htmlFor="remember" className="utMm18 checkZone gs09">
                              Remember Me
                            </label>
                          </li>
                          <li className="dyIB poR txtR">
                            <input
                              type="button"
                              defaultValue="Forgot Password"
                              className="utBd20 forgotBtn bls03 bgT"
                              onClick={()=>setForgotPW(true)}
                            />
                          </li>
                        </ul>
                        <input
                          type="submit"
                          defaultValue="LOG IN"
                          className="leafBtnC utBd20"
                          onClick={onSignIn}
                        />
                      </div>
                    </fieldset>
                  </form>
                  <div className={"forgotPw bGs01 dyN" + (forgotPW ? ' active' : '')}>
                    <form>
                      <fieldset>
                        <h2 className="utBd52 gs09 txtC">Forgot Password?</h2>
                        <p className="utBd20 bls06 txtC">
                          Forgot your password? Please provide the email address associated
                          with your account and we'll send you an email outlining
                          instructions for your password reset.
                        </p>
                        <div>
                          <ul>
                            <li className="wFull poR">
                              <label htmlFor="myEmail" className="utBd26 gs09">
                                Email
                              </label>
                              <input
                                type="email"
                                placeholder="Enter your email address"
                                id="myEmail"
                                className="utBd20"
                                required=""
                              />
                              <span className="utLt18 rs03 dyB poA txtL">
                                Please enter a valid email address: example@example.com
                              </span>
                            </li>
                            <li className="bls03 dyIB wFull poR txtR">
                              <button 
                              type="button" 
                              className="utBd20 backLog bls03 bgT" 
                              onClick={()=>setForgotPW(false)}>
                                Back to Login
                              </button>
                            </li>
                          </ul>
                          <input
                            type="button"
                            defaultValue="SUBMIT"
                            className="utBd20 leafBtnC signBtn"
                            data-popup="sendPopups"
                          />
                        </div>
                      </fieldset>
                    </form>
                  </div>
                </div>
                <div className="signUp">
                  <form onSubmit={onSignUp}>
                    <fieldset className="bGs01 txtC">
                      <h2 className="utBd52 gs09">Sign Up for an Account</h2>
                      <p className="utBd20 bls06">
                        Let's get you all set up so you can start creating your account.
                      </p>
                      <div>
                        <ul>
                          <li className="poR">
                            <label htmlFor="firstName" className="utBd26 gs09 txtL">
                              First Name
                            </label>
                            <input
                              type="text"
                              placeholder="Your first name"
                              id="firstName"
                              className="utBd20"
                              name="firstName"
                              value={signUpData.firstName}
                              onChange={inputHandler}
                              // required=""
                            />
                            <span className="utLt18 rs03 dyB poA txtL"
                              style={{display: upErrMsg.firstName ? 'block' : 'none'}}>
                              Please enter your first name.
                            </span>
                          </li>
                          <li className="poR">
                            <label htmlFor="lastName" className="utBd26 gs09 txtL">
                              Last Name
                            </label>
                            <input
                              type="text"
                              placeholder="Your last name"
                              id="lastName"
                              className="utBd20"
                              name="lastName"
                              value={signUpData.lastName}
                              onChange={inputHandler}
                              // required=""
                            />
                            <span className="utLt18 rs03 dyB poA txtL"
                              style={{display: upErrMsg.lastName ? 'block' : 'none'}}>
                              Please enter your last name.
                            </span>
                          </li>
                          <li className="wFull poR">
                            <label htmlFor="userEmail" className="utBd26 gs09 txtL">
                              Email
                            </label>
                            <input
                              type="email"
                              placeholder="Enter your email address"
                              id="userEmail"
                              className="utBd20"
                              name="email"
                              value={signUpData.email}
                              onChange={inputHandler}
                              // required=""
                            />
                            <span className="utLt18 rs03 dyB poA txtL"
                              style={{display: upErrMsg.signUpEmail ? 'block' : 'none'}}>
                              Please enter a valid email address: example@example.com
                            </span>
                          </li>
                          <li className="wFull poR">
                            <label htmlFor="userPW" className="utBd26 gs09 txtL">
                              Password
                            </label>
                            <PWVisible
                              name="password"
                              id="userPW"
                              value={signUpData.password}
                              onChange={inputHandler}
                              placeholder="Enter your password"
                            />
                            <span className="utLt18 rs03 dyB poA txtL"
                              style={{display: upErrMsg.signUpPW ? 'block' : 'none'}}>
                              Please enter your password.
                            </span>
                          </li>
                          <li className="dyIB wFull poR txtL">
                            <input type="checkbox" id="subscribe" name="subcheck" />
                            <label htmlFor="subscribe" className="utMm18 checkZone gs09">
                              Subscribe to our newsletter?
                            </label>
                          </li>
                        </ul>
                        <input
                          type="submit"
                          defaultValue="SIGN UP"
                          data-popup="thankPopups"
                          className="utBd20 leafBtnC signBtn"
                          onClick={onSignUp}
                        />
                      </div>
                    </fieldset>
                  </form>
                </div>
              </div>
            </section>
        </>
    )
}