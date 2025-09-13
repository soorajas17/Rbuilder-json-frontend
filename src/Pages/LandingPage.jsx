import { Button, Card, CardContent, Container, Typography } from '@mui/material';
import React from 'react';
import { FaClipboardList, FaEnvelopeOpenText, FaFileAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';


function LandingPage() {
  return (
    <>
      {/* hero */}
      <div style={{
        backgroundImage: `linear-gradient(rgba(10,10,10,0.6), rgba(10,10,10,0.6)), url("https://images.tech.co/wp-content/uploads/2023/09/22060737/Image-of-resume-on-a-desk-min.jpeg")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        flexDirection: "column",
        color: "white"
      }}>
        <Typography variant="h2" className='fw-bolder mb-3'>
          Buid Your Resume Faster <br /> with <span style={{ color: "orange", fontSize: "60px", fontWeight: "600" }}>RB</span>uilder
        </Typography>

        <Typography variant="h6" className=' mb-4'>
          Stand out in the job market with professional designs.
        </Typography>
        <Link to={"/resumegenerator"}> <Button variant="contained" size='large'>Start Now</Button> </Link>
      </div>

      {/* tools */}
      <Container className="py-5">
        <Typography variant="h4" align='center' className=' mb-5 fw-bold'>
          What You Can Do
        </Typography>
        <div className="row text-center g-4">
          <div className="col-md-3">
            <Card className='h-100 shadow-sm border-0'>
              <CardContent>
                <FaFileAlt size={40} className='text-primary mb-3' />
                <h5 className='fw-bold mb-2'>Create Resumes</h5>
                <p>Generate resumes tailored for the job you want.</p>
              </CardContent>
            </Card>
          </div>
          <div className="col-md-3">
            <Card className='h-100 shadow-sm border-0'>
              <CardContent>
                <FaEnvelopeOpenText size={40} className='text-success mb-3'/>
                <h5 className='fw-bold mb-2'>Write Cover Letters</h5>
                <p>Generate resumes tailored for the job you want</p>
              </CardContent>
            </Card>
          </div>
          <div className="col-md-3">
            <Card className='h-100 shadow-sm border-0'>
              <CardContent>
                <FaEnvelopeOpenText size={40} className='text-warning mb-3'/>
                <h5 className='fw-bold mb-2'>FInd Jobs</h5>
                <p>Instantly discover jobs that fit your profile</p>
              </CardContent>
            </Card>
          </div>
          <div className="col-md-3">
            <Card className='h-100 shadow-sm border-0'>
              <CardContent>
                <FaClipboardList size={40} className='text-danger mb-3'/>
                <h5 className='fw-bold mb-2'>Track Applications</h5>
                <p>Keep track of all your applications in one place</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </Container>

      {/* showcase */}
      <div className="bg-light py-5">
        <Container>
          <div className="row align-items-center">
            <div className="col-md-6">
              <Typography variant='h5' className='fw-bold mb-3'>
                Stunning Resume Templates
              </Typography>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus, natus! Esse dolorem, quas obcaecati at eius culpa qui, ducimus doloribus dolorum facilis voluptatibus aperiam necessitatibus dolore ullam nesciunt accusantium dolor!
              </p>
              <Button variant='outlined'color='primary'>View Samples</Button>
            </div>
            <div className="col-md-6 text-center">
              <img src="https://static.vecteezy.com/system/resources/thumbnails/035/038/952/small_2x/man-applicant-with-resume-in-hands-came-to-interview-in-company-to-get-desired-job-with-high-salary-png.png"
               className='img-fluid' style={{ maxHeight: "300px", objectFit: "contain" }} />
            </div>
          </div>
        </Container>
      </div>
    </>
  )
}

export default LandingPage
