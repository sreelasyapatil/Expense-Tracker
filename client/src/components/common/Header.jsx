import { useContext } from 'react'
import { useUser,useClerk } from '@clerk/clerk-react'
import logo from '../../assets/logo.png'
import { Link,useNavigate } from 'react-router-dom'
import { userContextObj } from '../../context/UserContext' 

function Header() {

  const { signOut } = useClerk();
  const navigate = useNavigate();
  const { currentUser, setCurrentUser } = useContext(userContextObj) ;

  async function handleSignout(){
    await signOut();
    setCurrentUser(null);
    navigate('');
    localStorage.clear();
  }

  const { isSignedIn,user } = useUser();

  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <a href="#" className="navbar-brand">
          <img src={logo} width='30px' height='30px' className='d-inline-block mx-2' alt="exp" />
          Expense Tracker
        </a>
        {/* collapsing part */}
        <div className="collapse navbar-collapse" id='navbarNav'>
          {
            !isSignedIn ? <>
              <ul className="navbar-nav ms-auto mx-2">
                <li className="nav-item">
                  <Link to='' className='nav-link fs-5' >Home</Link>
                </li>
                <li className="nav-item">
                  <Link to='signin' className='nav-link fs-5' >Signin</Link>
                </li>
                <li className='nav-item' >
                  <Link className="nav-link fs-5" to='signup' >Signup</Link>
                </li>
              </ul>
            </>:
            <nav className="navbar navbar-light bg-light ms-auto">
              <div style={{position:'relative'}} >
                <img src={user.imageUrl} width='30px' height='30px' className='rounded-circle d-inline-block align-top mx-1' alt="" />
              </div>
              <p className="mb-0 user-name" >{currentUser.firstName}</p>
              <button className="btn btn-primary mx-2" onClick={handleSignout} >Signout</button>
            </nav>
          }
        </div>
      </nav>
    </div>
  )
}

export default Header