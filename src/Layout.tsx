import {Navbar, Container, Row, Col } from 'react-bootstrap'
import RightDesk from './assets/RightDesk.png'
import Drapeau from './assets/drapeauUSA.png'
import {Dropdown} from 'react-bootstrap'
import { Outlet, Link } from 'react-router-dom';

const Layout = () => {
  return (
    <div>
        <Container fluid className='bg-light'>
            <Navbar className='align-items-center ' style={{height:'5em'}}>
          <Navbar.Brand className='bg-white'>
            <img src={RightDesk} alt="RightDesk" />
          </Navbar.Brand>
        
          <Navbar.Text className="ms-auto m-3 bg-light">
            <small>SARA DOE</small>
          </Navbar.Text>
          
          <i className="bi bi-bell-fill me-3"></i>
          
          <Dropdown className='me-3'>
            <Dropdown.Toggle variant="light" id="dropdown-basic" className="py-0 px-1">
              <img src={Drapeau} alt="" style={{width:'16px', height:'12px'}}/>
              <small style={{fontSize:'0.7rem'}}>ENGLISH</small>
            </Dropdown.Toggle>
          </Dropdown>
          
          <i className="bi bi-grid-fill me-5 "></i>
      </Navbar> <hr style={{height:'1px', margin:'0px'}}/>

      <Row >
        <Col xs={12} md={3} xl={2} className='bg-white min-vh-500 m-0 px-3 pt-3 d-flex flex-column align-items-center' style={{left: 1, width:'225px',height:'900px'}}>
        <p style={{fontSize:'11px'}} className='text-secondary'>MENU</p>
        <div className='d-flex align-items-center mb-1 text-primary justify-content-between' style={{width:'100px'}}>
        <i className="bi bi-speedometer2 "></i>
        <Link to="/" className='text-decoration-none'><small>Dashboard</small></Link>
      </div> <br />
      <div className='d-flex align-items-center mb-1 justify-content-between' style={{width:'89px'}}>
        <i className="bi bi-file-text "></i>
        <Link to="/request" className='text-decoration-none text-secondary'><small>Request</small></Link>
        
      </div> <br />
      <div className='d-flex align-items-center mb-1 justify-content-between' style={{width:'80px'}}>
        <i className="bi bi-person "></i>
        <small>Profile</small>
      </div> <br />
      <div className='d-flex align-items-center mb-1 justify-content-between'style={{width:'80px'}}>
        <i className="bi bi-box-arrow-right "></i>
        <small>Logout</small>
      </div>
        </Col>
        <Col xs={12} md={6} xl={10} className='bg-light w-55'>
        <Row>
          <Outlet />
        </Row>
        </Col>
      </Row>
        </Container>
    </div>
  )
}

export default Layout