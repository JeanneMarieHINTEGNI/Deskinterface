import {Button, Dropdown, Container, Row, Col } from 'react-bootstrap'
import Echart from './Echart'
import PieEchart from './Pieechart'
import Data from './Data'
import avatar from './assets/avatar.jpg'
import Profil from './assets/profil_fille.jpg'
import Fille from './assets/profil_2_fille.jpg'
import 'bootstrap-icons/font/bootstrap-icons.css'
import 'bootstrap/dist/css/bootstrap.min.css'


const Dashboard = () => {
  return (
    <div>
      
            <Col xs={12} md={6} xl={10} className='bg-light w-55'>
         <Container className='py-4 px-4'>
        <p style={{fontSize:'25px'}}>Dashboard</p>
        <Row className='d-flex'>
        <Col xs={12} md={6} xl={6} className=' md-2 ms-auto '>
        <div className='d-flex justify-content-between g-3' >
        <div className="card text-white bg-primary p-4 c" style={{width: '240px', height: '170px', borderRadius: '25px'}} >
          <div className="d-flex align-items-center gap-3">
            <i className="bi bi-facebook fs-2"></i>
            <h6 className="card-title mb-0" style={{fontSize:'15px'}}>FACEBOOK</h6>
          </div>
          <h3 className='mb-1 mt-3'>52</h3>
          <p className="card-text">Total Request</p>
        </div>
        <div className="card text-white bg-success mb-5 p-4" style={{width: '240px', height: '170px', borderRadius: '25px'}} >
          <div className="d-flex align-items-center gap-3">
            <i className="bi bi-whatsapp fs-2"></i>
            <h6 className="card-title mb-0" style={{fontSize:'15px'}}>WHATSAPP</h6>
          </div>
          <h3 className='mb-1 mt-3'>13</h3>
          <p className="card-text">Total Request</p>
        </div>
        </div>
        <div className='card mb-5'>
          <div className="d-flex align-items-center justify-content-between mb-3 px-3 mt-3">
            <p className="mb-0">Recent Request</p>
            <Dropdown>
              <Dropdown.Toggle variant="light" id="dropdown-basic">
                <small className='text-secondary'>FILTER BY</small>
              </Dropdown.Toggle>

              <Dropdown.Menu>
                <Dropdown.Item href="#">
                  <i className="bi bi-facebook me-2 text-primary border border-2 border-primary bg-light rounded-circle p-1"></i>
                  <small>FACEBOOK</small>
                </Dropdown.Item>
                <Dropdown.Item href="#">
                  <i className="bi bi-whatsapp me-2 text-success rounded-circle border border-2 border-success bg-light p-1"></i>
                  <small>WHATSAPP</small>
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>
          <div className='list-group list-group-flush '>
            <div className='list-group-item justify-content-between align-items-center px-3'>
              <div className='d-flex align-items-center'>
                <div className='position-relative me-3'>
                   <img src={avatar} alt="User" className='rounded-circle border-secondary ' style={{width:'50px', height:'50px'}} />
                    <i className="bi bi-whatsapp position-absolute top--2  end-0 text-success rounded-circle border border-2 border-success bg-light p-1"
                      style={{ fontSize: '12px', width: '25px', height: '25px' }} >
                   </i>
                </div>
                <div>
                  <p style={{fontSize:'12px'}}>Request for WhatsApp Integration <br />
                    <small className='text-secondary' style={{fontSize:'10px'}}>Orange South Africa · 1 min ago</small>
                  </p>
                </div>
                 <div className='ms-auto'>
                  
                   <Button className='ms-auto border border-1 border-primary bg-light text-primary' style={{fontSize:'10px'}}>VIEW RESQUEST</Button>
                    
                   </div>
                
              </div>
            </div>
            <div className='list-group-item justify-content-between align-items-center px-3'>
              <div className='d-flex align-items-center'>
                <div className='position-relative me-3'>
                   <img src={Profil} alt="User" className='rounded-circle border-secondary ' style={{width:'50px', height:'50px'}} />
                    <i className="bi bi-facebook position-absolute bottom-50  end-0 text-primary rounded-circle border border-2 border-primary bg-light p-1"
                      style={{ fontSize: '12px', width: '25px', height: '25px' }} >
                   </i>
                </div>
                <div>
                  <p style={{fontSize:'12px'}} >Request for Facebook Integration <br />
                    <small className='text-secondary' style={{fontSize:'10px'}} >Insurance Accra · 10 min ago</small>
                  </p>
                </div>
                 <div className='ms-auto'>
                   <Button className='ms-auto border border-1 border-primary bg-light text-primary' style={{fontSize:'10px'}}>VIEW RESQUEST</Button>
                   </div>
              </div>
            </div>
            <div className='list-group-item justify-content-between align-items-center px-3'>
              <div className='d-flex align-items-center'>
                <div className='position-relative me-3'>
                   <img src={Fille} alt="User" className='rounded-circle border-secondary ' style={{width:'50px', height:'50px'}} />
                    <i className="bi bi-facebook position-absolute top-0  end-0 text-primary rounded-circle border border-2 border-primary bg-light p-1"
                      style={{ fontSize: '12px', width: '25px', height: '25px' }} >
                   </i>
                </div>
                <div>
                  <p style={{fontSize:'12px'}}>Request for WhatsApp Integration <br />
                    <small className='text-secondary' style={{fontSize:'10px'}}>Insurance Accra · 10 min ago</small>
                  </p>
                </div>
                 <div className='ms-auto'>
                   <Button className='ms-auto border border-1 border-primary bg-light text-primary' style={{fontSize:'10px'}}>VIEW RESQUEST</Button>
                   </div>
              </div>
              <div className='list-group-item d-flex justify-content-center align-items-center px-0'>
                <h6 className='text-primary m-0 ' style={{fontSize:'13px'}}>VIEW ALL REQUEST</h6>
              </div>
            </div>
          </div>
        </div>
        </Col>
       <Col xs={12} md={6} xl={6} className='card'style={{height:'532px'}}>
       <div className='pt-4 '>
       <h5 className='  mb-2  '>Data Visualisation</h5>
       <div className='d-flex align-items-center   gap-3'>
        <Dropdown >
              <Dropdown.Toggle variant="light" id="dropdown-basic"  style={{width:'155px'}}>
                <small className='text-secondary' style={{fontSize:'10px'}}>FILTER BY</small>
              </Dropdown.Toggle>

              <Dropdown.Menu>
                <Dropdown.Item href="#">
                  <i className="bi bi-facebook me-2 text-primary border border-2 border-primary bg-light rounded-circle p-1"></i>
                  <small>FACEBOOK</small>
                </Dropdown.Item>
                <Dropdown.Item href="#">
                  <i className="bi bi-whatsapp me-2 text-success rounded-circle border border-2 border-success bg-light p-1"></i>
                  <small>WHATSAPP</small>
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>

            <Dropdown>
              <Dropdown.Toggle variant="light" id="dropdown-basic">
                <i className="bi bi-calendar4-week me-2"></i>
                <small className='text-secondary'style={{fontSize:'10px'}}>5TH - JUNE 2020</small>
              </Dropdown.Toggle>
              <Dropdown.Menu>
                  <Data />
              </Dropdown.Menu>
            </Dropdown>
       </div>
       </div>
       <div className='position-relative'>
      <div style={{ 
        position: 'absolute', 
        top: '20px', 
        left: '20px', 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '10px',
        zIndex: 10 
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ 
            width: '10px', 
            height: '10px', 
            borderRadius: '50%', 
            backgroundColor: '#25D366',
            display: 'inline-block' 
          }}></span>
          <small style={{fontSize:'10px'}}>WHATSAPP</small>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ 
            width: '10px', 
            height: '10px', 
            borderRadius: '50%', 
            backgroundColor: '#2593ecff',
            display: 'inline-block' 
          }}></span>
          <small style={{fontSize:'10px'}}>FACEBOOK</small>
        </div>
      </div>
      </div>
            <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', alignItems: 'center' }}>
              <Echart />
              <PieEchart />
            </div>
       </Col>
        </Row>
        <Row>
        <Col xs={12} md={12} xl={12}>
          <footer className='bg-light border-top py-3 mt-5 card' >
            <Container fluid>
              <Row className='align-items-center'>
                <Col xs="auto">
                  <span className='text-primary fw-bold' style={{fontSize:'10px'}}>RightCare © 2019</span>
                </Col>
                <Col className='d-flex gap-3 '>
                  <a href="#" className='text-secondary text-decoration-none text-nowrap' style={{fontSize:'10px'}}>Learn about RightCare</a>
                  <a href="#" className='text-secondary text-decoration-none text-nowrap'style={{fontSize:'10px'}}>More Products</a>
                  <a href="#" className='text-secondary text-decoration-none text-nowrap' style={{fontSize:'10px'}}>Go to RightCom XP</a>
                </Col>
                <Col xs="auto" className='ms-auto' style={{fontSize:'10px'}}>
                  <span className='text-secondary text-nowrap'>
                    A product of <span className='text-success'>Right</span><span className='text-primary'>Com</span>
                  </span>
                </Col>
              </Row>
            </Container>
          </footer>
              </Col>

      </Row>
        </Container>
        
       </Col>
       
        </div>
        
    
  )
}

export default Dashboard