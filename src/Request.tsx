import { Button, Card, Col, Container, Dropdown,DropdownButton,Modal,Row } from 'react-bootstrap'
import Ghanadrap from './assets/Ghana.png'
import { useState } from 'react';
const Request = () => {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  return (
    <div>
        <Container fluid className='bg-light mt-5 ms-5'>
          <Row>
            <Col xl={12} md={6} xs={3}>
            
            <div className='p-3 border-bottom'>
                <p className='fw-bold mb-1'>Request ID No.#34421231</p>
                <div className='d-flex align-items-center'>
                    <small style={{fontSize:'10px'}}>Request Table</small> 
                    <i className="bi bi-chevron-right ms-2 me-2" style={{fontSize:'8px'}}></i>
                    <small style={{fontSize:'10px'}} className='text-secondary'>Request Details</small> 
                </div>
            </div>
            <Row>
                <Col>
               <Card >
                 <Row className='g-0'>
                  <Col className='border-end ms-3'>
                  <Col xl={10} className='p-4 '>
                  <div className='d-flex align-items-center'>
                    <i className="bi bi-circle text-light" style={{fontSize:'60px'}}></i>
                    <p className='mb-0 ms-3'>WhatsApp Integration Request</p>
                    <h6 className='mb-0 ms-auto' style={{fontSize:'12px'}}>STATUS:</h6>
                    <i className="bi bi-square-fill text-primary ms-2" style={{fontSize:'9px'}}></i>
                    <h6 className='text-primary mb-0 ms-2' style={{fontSize:'12px'}}>NEW</h6>
                  </div>
                  <Row>
                  <hr style={{border: 'none', borderTop: '1px dashed #807d7dff'}} className='ms-5' />

                    <h5 className='text-primary ms-5' style={{fontSize:'17px'}}>REQUEST DETAILS</h5>
                    <Row className='ms-5 g-3'>
                    <Col xl={6} lg={6} md={12} sm={12} >
                      <Card >
                        <Card.Body>
                          <small className='text-secondary d-block mb-1'>BUSINESS NAME</small>
                          <p className='mb-0' style={{fontSize:'12px'}}>Orange</p>
                        </Card.Body>
                      </Card>
                    </Col>
                    <Col xl={6} lg={6} md={12} sm={12} >
                      <Card >
                        <Card.Body>
                          <small className='text-secondary d-block mb-1'>BUSINESS TYPE</small>
                          <p className='mb-0' style={{fontSize:'12px'}}>Télécommunication</p>
                        </Card.Body>
                      </Card>
                    </Col>
                    <Col xl={6} lg={6} md={12} sm={12} >
                      <Card >
                        <Card.Body>
                          <small className='text-secondary d-block mb-1'>BUSINESS ADDRESS</small>
                          <p className='mb-0' style={{fontSize:'12px'}}>34, Collins Road, Accra</p>
                        </Card.Body>
                      </Card>
                    </Col>
                    <Col xl={6} lg={6} md={12} sm={12}>
                      <Card >
                        <Card.Body>
                          <small className='text-secondary d-block mb-1'>COUNTRY</small>
                          <p className='mb-0' style={{fontSize:'12px'}}>Ghana</p>
                        </Card.Body>
                      </Card>
                    </Col>
                    </Row>
                    <Row className='mt-4 ms-5'>
                      <Col>
                      <Card className='border border-success mb-3' style={{height:'90px'}}>
                        <Card.Body>
                          <Card.Text style={{fontSize:'15PX'}}>
                            MOBILE NUMBER
                          </Card.Text>
                          <div className='d-flex align-items-center border border-light rounded '>  
                          <Dropdown>
                            <Dropdown.Toggle variant="light" id="dropdown-basic" 
                            className="d-flex align-items-center border-0 bg-transparent p-0 text-dark shadow-none" 
                            style={{ fontSize: '14px' }}>
                            <img src={Ghanadrap} alt="Ghanadrap" style={{ width: '20px', marginRight: '8px' }} />
                              +233 
                            </Dropdown.Toggle>
                            <Dropdown.Menu>
                              <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                              <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                              <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                            </Dropdown.Menu>
                          </Dropdown>
                          <span className="ms-3 fw-bold text-secondary" style={{ fontSize: '14px' }}>
                            903-231-1231
                          </span>
                          <div className="ms-auto text-success">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-check-circle-fill" viewBox="0 0 16 16">
                          <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"/>
                        </svg>
                      </div>
                          </div>
                        </Card.Body>
                      </Card>
                      </Col>
                    </Row>
                    <Row className='mt-4 ms-5'>
                      <Col>
                      <Card >
                        <div className='ms-3'>
                       <h6 className='text-secondary mt-3' style={{fontSize:'12px'}}>BUSINESS DESCRIPTION</h6>
                       <p  className=' mt-3'style={{fontSize:'12px'}}>Your mobile phone is under review for approval, <br />
                        this process takes 24hrs - 3 days. An email will be sent to you</p>
                        </div>
                      </Card>
                        </Col>
                    </Row>
                  <hr style={{border: 'none', borderTop: '1px dashed #807d7dff'}} className='ms-5 mt-4'/>
                  </Row>
                  </Col>
                  </Col>
                  <Col xl={4} className='border-light'>
                  <h6 className='ms-5 mt-5' style={{fontSize:'12px'}}>Request Date</h6>
                  <p className="badge bg-light text-dark mt-3 ms-5 d-flex justify-content-center align-items-center"
                   style={{height:'50px', width:'190px', fontSize:'15px'}}>12 Sept 2020 7:00 PM</p>

                   <div className='ms-5'>
                    <p  style={{fontSize:'12px'}}>integration Platform</p>
                    <div className='d-flex align-items-center '>
                      <i
                            className="bi bi-whatsapp text-success border border-success 
                            rounded d-flex justify-content-center align-items-center"
                            style={{
                                fontSize: '14px',
                                width: '28px', 
                                height: '25px',
                            }}>
                      </i>
                      <h6 className=" mb-0 ms-2 text-success" style={{fontSize:'12px'}}>WHATSAPP</h6>
                    </div>
                    <div className='mt-4'>
                    <p style={{fontSize:'12px'}}>Request Timeline</p>
                    <div className='mt-4 mb-5 d-flex justify-content-center align-items-center'>
                      <div className='d-flex flex-column align-items-center'>
                          <p style={{fontSize:'12px'}} className='text-secondary mb-1'>DD</p>
                          <div 
                              className="badge bg-light text-secondary   d-flex justify-content-center align-items-center"
                              style={{height:'42px', width:'65px', fontSize:'15px'}}
                          >
                            2
                          </div>
                      </div>
                   <div className='d-flex flex-column align-items-center ms-3'>
                          <p style={{fontSize:'12px'}} className='text-secondary mb-1'>HR</p>
                          <div 
                              className="badge bg-light text-secondary   d-flex justify-content-center align-items-center"
                              style={{height:'42px', width:'65px', fontSize:'15px'}}
                          >
                            23
                          </div>
                      </div> 
                      <div className='align-self-end mx-2' style={{ marginBottom: '5px' }}> 
                          <span className='fw-bold text-dark' style={{ fontSize:'15px' }}>:</span>
                      </div>
                   <div className='d-flex flex-column align-items-center ms-3'>
                          <p style={{fontSize:'12px'}} className='text-secondary mb-1'>MM</p>
                          <div 
                              className="badge bg-light text-secondary  d-flex justify-content-center align-items-center"
                              style={{height:'42px', width:'65px', fontSize:'15px'}}
                          >
                            56
                          </div>
                      </div>
                      <div className='align-self-end mx-2' style={{ marginBottom: '5px' }}> 
                          <span className='fw-bold text-dark' style={{ fontSize:'15px' }}>:</span>
                      </div>
                  <div className='d-flex flex-column align-items-center ms-3'>
                          <p style={{fontSize:'12px'}} className='text-secondary mb-1'>SS</p>
                          <div 
                              className="badge bg-light text-secondary  d-flex justify-content-center align-items-center"
                              style={{height:'42px', width:'65px', fontSize:'15px'}}
                          >
                            30
                          </div>
                      </div>
                    </div>
                    </div>
                    <div>
                      <p style={{fontSize:'12px'}}>Status</p>
                     <Dropdown>
        <Dropdown.Toggle 
            variant="light" 
            id="dropdown-status-select" 
            className="d-flex align-items-center border bg-white text-dark shadow-none w-50" 
            style={{ fontSize: '14px', height: '40px' }}
        >
          <span className="d-flex align-items-center me-auto">
            <span 
                className="rounded-circle me-2" 
                style={{ 
                    height: '10px', 
                    width: '10px', 
                    backgroundColor: 'orange' 
                }}
            ></span>
            In Progress
            </span>
        </Dropdown.Toggle>
        <Dropdown.Menu className="w-50">
            <Dropdown.Item href="#/in-progress" className="d-flex align-items-center">
                <span className="rounded-circle me-2" style={{ height: '10px', width: '10px', backgroundColor: 'orange' }}></span>
                In Progress
            </Dropdown.Item>
            <Dropdown.Item href="#/another-status" className="d-flex align-items-center">
                <span className="rounded-circle me-2" style={{ height: '10px', width: '10px', backgroundColor: 'orange' }}></span>
                In Progress
            </Dropdown.Item>
            <Dropdown.Item href="#/completed" className="d-flex align-items-center">
                <span className="rounded-circle me-2" style={{ height: '10px', width: '10px', backgroundColor: 'green' }}></span>
                Completed
            </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
          </div>
            <div className='mt-3 d-grid'> 
                        <button className='btn btn-primary fw-bold' onClick={handleShow} style={{width:'250px'}}>
                            UPDATE STATUS
                        </button>
                    </div>
                   </div>
                  </Col>
                </Row>
               </Card>
                
               
               
                </Col>
                </Row>
                
               <Row>
        <Col xs={12} md={12} xl={12}>
          <footer className='bg-light border-top py-3 mt-5 card' style={{width:'1530px'}}>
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
      </Col>
          </Row>
        </Container>
    </div>
  )
}

export default Request