import React from 'react';
import MenyimpanData from './usestate/Dasar.jsx';
import Praktik from './usestate/Praktik.jsx';
import PraktikTwo from './usestate/PraktikTwo.jsx';
import Basic from './usestate/Basic.jsx';
import Login from './formUncontrolledVsControlled/LoginForm.jsx';
import LoginForm from './formUncontrolledVsControlled/LoginFormWithUseReff.jsx';
import LoginFormControlled from './formUncontrolledVsControlled/LoginFormControlled.jsx';
import SignUp from './formUncontrolledVsControlled/TugasFormSignUp.jsx';

function AppUseState() {
    return (
        <div>
            <SignUp />
        </div>
    )
}

export default AppUseState;