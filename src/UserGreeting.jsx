import PropTypes from 'prop-types';

function UserGreeting(props)
{
    
    const welcomeMessage = <h2 className="welcome-message">
                            Welcome {props.username}
                            </h2>

    const loginPrompt = <h2 className="login-prompt">
                        Login to continue
                        </h2>                            
    
        return (props.isloggedIn? welcomeMessage:loginPrompt);
    
}

UserGreeting.proptypes = {
    loggedIn : PropTypes.bool,
    username : PropTypes.string,
}

UserGreeting.defaultProps ={
    isloggedIn : false,
    username : "Guest",
}

export default UserGreeting;

//or we may write
// if(props.loggedIn)
//{
//    return <h1 className="welcome-message">Welcome {props.username}</h1>
//}
//else return <h1 className="login-prompt">Login to continue</h1> 

//OR we may write
//return(props.loggedIn? <h1>Welcome {props.username}</h1>: <h1>Login to continue</h1> )