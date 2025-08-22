import React from 'react';

export default function SignInRegex({email, password, setErrMsg, setPopup, navigate}) {
    const errors = {};

    if(!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      errors.signInEmail = true;
    }
    
    if(!password){
      errors.signInPW = true;
    }

    if(Object.keys(errors).length > 0){
      setErrMsg(errors);
      setPopup(true);
      return;
    }
    fetch('http://localhost:8001/signIn',
      {
        credentials: 'include',
        headers: {"Content-Type": "application/json"},
        method: 'POST',
        body: JSON.stringify({
          email,
          password
        })
      }
    ).then((response) => response.json())
    .then((state) => {
      console.log(state);
      if(state.state && state.result === true){
        // localStorage.setItem('isLoggedIn', 'true');
        navigate('/');
      }else{
        setErrMsg({ login: true });
        setPopup(true);
      }
    })
}

    // const [signInEmail, setSignInEmail] = useState('');
    // const [signInPW, setSignInPW] = useState('');
    // const [inPopup, setInPopup] = useState(false);
    // const [inErrMsg, setInErrMsg] = useState({});

    // const onSignIn =(e) => {
    //   const navigate = useNavigate();
    //   console.log(signInEmail, signInPW);
    //   e.preventDefault();

    //   const errors = {};

    //   if(!signInEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(signInEmail)){
    //     errors.signInEmail = true;
    //   }
    
    //   if(!signInPW){
    //     errors.signInPW = true;
    //   }
    
    //   if(Object.keys(errors).length){
    //     setInErrMsg(errors);
    //     setInPopup(true);
    //     return;
    //   }

    //   fetch('http://localhost:8001/signIn',
    //     {
    //       credentials: 'include',
    //       headers: {"Content-Type": "application/json"},
    //       method: 'POST',
    //       body: JSON.stringify({
    //         email: signInEmail,
    //         password: signInPW
    //         // 키 값 value값 동일시 생략가능.
    //         // userId: 'baeyoungeun',
    //         // password: '1234'
    //       })
    //     }
    //   ).then((response) => response.json())
    //   .then((state) => {
    //     console.log(state);
    //     if(state.success){
    //       navigate('/');
    //     }else{
    //       setInErrMsg({ login: true });
    //       setInPopup(true);
    //     }
    //   })
    // }


    // const onSignIn =(e) => {
    //   e.preventDefault();
    //   signIng({
    //     email: signInEmail,
    //     password: signInPW,
    //     setErrMsg: setInErrMsg,
    //     setPopup: setInPopup,
    //     // navigate,
    //   });
    // }

    // function signIng({email, password, setErrMsg, setPopup, navigate}){
//   // const errors = {};

//   // if(!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
//   //   errors.signInEmail = true;
//   // }

//   // if(!password){
//   //   errors.signInPW = true;
//   // }

//   if(Object.keys(errors).length){
//     setErrMsg(errors);
//     setPopup(true);
//     return;
//   }
//   fetch('http://localhost:8001/signIn',
//     {
//       credentials: 'include',
//       headers: {"Content-Type": "application/json"},
//       method: 'POST',
//       body: JSON.stringify({
//         email,
//         password
//       })
//     }
//   ).then((response) => response.json())
//   .then((state) => {
//     console.log(state);
//     if(state.success){
//       navigate('/');
//     }else{
//       setErrMsg({ login: true });
//       setPopup(true);
//     }
//   })

    // }