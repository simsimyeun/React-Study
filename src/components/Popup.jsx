import React from 'react';

export default function Popup({id, message, onClose, onConfirm}) {

    return(
        <>
            <div id="Popups">
                  <div className="popupContent">
                    <input type="button" 
                      defaultValue="close" 
                      className="closeBtn" 
                      onClick={onClose}
                      />
                    <span className="utLt36">{message}</span>
                    <input type="button" 
                      defaultValue="OK" 
                      className="utBd20 okBtn"
                      onClick={onConfirm || onClose}
                       />
                  </div>
            </div>
            {/* <div id="faildPopups">
                  <div>
                    <input type="button" 
                      defaultValue="close" 
                      className="closeBtn" 
                      onClick={() => setShowPopup(false)}
                      />
                    <span className="utLt36">The email or password you entered is incorrect!</span>
                    <input type="button" 
                      defaultValue="OK" 
                      className="utBd20 okBtn"
                      onClick={() => setShowPopup(false)}
                       />
                  </div>
            </div> */}
            {/* <div id="sendPopups">
              <div>
                <input type="button" defaultValue="close" className="closeBtn" />
                <span className="utLt36">Send Complete!</span>
                <input type="button" defaultValue="OK" className="utBd20 okBtn" />
              </div>
            </div> */}
            {/* <div id="thankPopups">
              <div>
                <input type="button" defaultValue="close" className="closeBtn" />
                <span className="utLt36">
                  Thank you for signing up! Please complete your login!
                </span>
                <input
                  type="button"
                  defaultValue="OK"
                  className="utBd20 logInBtn okBtn"
                />
              </div>
            </div> */}
        </>
    )
}