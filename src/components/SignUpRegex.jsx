import React from 'react';

export default function SignUpRegex({signUpData, setUpErrMsg, setUpPopup, setUpErrPopup}) {
    const { firstName, lastName, email, password } = signUpData;
    const errors = {};

    if(!firstName || !/^[A-Za-z]+$/.test(firstName)){
        errors.firstName = true;
      }
      if(!lastName || !/^[A-Za-z]+$/.test(lastName)){
        errors.lastName = true;
      }
      if(!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
        errors.signUpEmail = true;
      }
      if(!password){
        errors.signUpPW = true;
      }
      
      if(Object.values(errors).length){
        setUpErrMsg(errors);
        return;
      }
       fetch('http://localhost:8001/signUp',
        {
          credentials: 'include',
          headers: {"Content-Type": "application/json"},
          method: 'POST',
          body: JSON.stringify({
            userId: email,
            password,
            firstName,
            lastName,
            email
          })
        }
      ).then((response) => response.json())
      .then((state) => {
        console.log(state);
        if(state.result === true && state.state === true){
          localStorage.setItem('firstName', firstName);
          localStorage.setItem('lastName', lastName);
          setUpPopup(true);
          setUpErrPopup(false);
        }else if(state.result === true && state.state === false) {
          setUpErrPopup(true);
          setUpPopup(false);
        }else{
          setUpErrMsg({});
          setUpErrPopup(false);
          setUpPopup(false);
        }
      })

}



// const [signUpData, setSignUpData] = useState({
//       firstName: '',
//       lastName: '',
//       email: '',
//       password: ''
//     });

//     const inputHandler = (e) => {
//       const { name, value } = e.target;
//       setSignUpData((prev) => ({
//         ...prev,
//         [name]: value,
//       }));
//     };

//     // const [firstName, setFirstName] = useState('');
//     // const [lastName, setLastName] = useState('');
//     // const [signUpEmail, setSignUpEmail] = useState('');
//     // const [signUpPW, setSignUpPW] = useState('');
//     const [upPopup, setUpPopup] = useState(false);
//     const [upErrMsg, setUpErrMsg] = useState({});

//     const onSignUp =(e) => {
//       e.preventDefault();
//       const errors = {};
//       const { firstName, lastName, email, password } = signUpData;

//       if(!firstName || !/^[A-Za-z]+$/.test(firstName)){
//         errors.firstName = true;
//       }
//       if(!lastName || !/^[A-Za-z]+$/.test(lastName)){
//         errors.lastName = true;
//       }
//       if(!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
//         errors.signUpEmail = true;
//       }
//       if(!password){
//         errors.signUpPW = true;
//       }
      
//       if(Object.values(errors).length){
//         setUpErrMsg(errors);
//         // setShowPopup(true);
//         return;
//       }

//       fetch('http://localhost:8001/signUp',
//         {
//           credentials: 'include',
//           headers: {"Content-Type": "application/json"},
//           method: 'POST',
//           body: JSON.stringify({
//             userId: email,
//             password,
//             firstName,
//             lastName,
//             email
//           })
//         }
//       ).then((response) => response.json())
//       .then((state) => {
//         console.log(state);
//         if(state.success){
//           navigate('/');
//         }else{
//           setUpErrMsg({});
//           setUpPopup(true);
//         }
//       })
//     }

// const onSignUp =(e) => {
    //   e.preventDefault();
    //   signUpg({
    //     firstName,
    //     lastName,
    //     email: signUpEmail,
    //     password: signUpPW,
    //     setErrMsg: setUpErrMsg,
    //     setPopup: setUpPopup,
    //     // navigate,
    //   });
    // }

    // const onSignUp =(e) => {
    //   e.preventDefault();
    //   // e.stopPropagation();
    //   const errors = {};

    //   if(!firstName || !/^[A-Za-z]+$/.test(firstName)){
    //     errors.firstName = true;
    //   }
    //   if(!lastName || !/^[A-Za-z]+$/.test(lastName)){
    //     errors.lastName = true;
    //   }
    //   if(!signUpEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(signUpEmail)){
    //     errors.signUpEmail = true;
    //   }
    //   if(!signUpPW){
    //     errors.signUpPW = true;
    //   }
      
    //   if(Object.values(errors).length){
    //     setUpErrMsg(errors);
    //     // setShowPopup(true);
    //     return;
    //   }

    //   fetch('http://localhost:8001/signUp',
    //     {
    //       credentials: 'include',
    //       headers: {"Content-Type": "application/json"},
    //       method: 'POST',
    //       body: JSON.stringify({
    //         userId: signUpEmail,
    //         // userId: "bye",
    //         password: signUpPW,
    //         // password: "1234",
    //         // firstName: "youngEun",
    //         firstName,
    //         // lastName: "bae",
    //         lastName,
    //         // email: "test@test.com"
    //         email: signUpEmail
    //       })
    //     }
    //   ).then((response) => response.json())
    //   .then((state) => {
    //     console.log(state);
    //     if(state.success){
    //       navigate('/');
    //     }else{
    //       setUpErrMsg({});
    //       setUpPopup(true);
    //     }
    //   })
    // }

// function signUpg({firstName, lastName, email, password, setErrMsg, setPopup, navigate}){
//   const errors = {};

//       if(!firstName || !/^[A-Za-z]+$/.test(firstName)){
//         errors.firstName = true;
//       }
//       if(!lastName || !/^[A-Za-z]+$/.test(lastName)){
//         errors.lastName = true;
//       }
//       if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
//         errors.signUpEmail = true;
//       }
//       if(!password){
//         errors.signUpPW = true;
//       }
      
//       if(Object.values(errors).length){
//         setErrMsg(errors);
//         // setPopup(true);
//         return;
//       }

//       fetch('http://localhost:8001/signUp',
//         {
//           credentials: 'include',
//           headers: {"Content-Type": "application/json"},
//           method: 'POST',
//           body: JSON.stringify({
//             userId: email,
//             // userId: "bye",
//             password: password,
//             // password: "1234",
//             // firstName: "youngEun",
//             firstName,
//             // lastName: "bae",
//             lastName,
//             // email: "test@test.com"
//             // email: signUpEmail
//           })
//         }
//       ).then((response) => response.json())
//       .then((state) => {
//         console.log(state);
//         if(state.success){
//           navigate('/');
//         }else{
//           setErrMsg({});
//           setPopup(true);
//         }
//       })
// }