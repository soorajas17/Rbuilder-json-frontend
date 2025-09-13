import { Button } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'


function ResumeGenerator() {
  return (
    <div style={{
      backgroundImage: `linear-gradient(rgba(10,10,10,0.6), rgba(10,10,10,0.6)), url("https://static.vecteezy.com/system/resources/previews/007/143/703/non_2x/woman-submit-resume-to-employer-to-review-job-application-the-concept-presents-the-ability-for-the-company-to-agree-with-the-position-of-the-job-free-photo.JPG")`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      minHeight: "92vh",
      display:"flex",
      justifyContent: "center",
      alignItems:"center",
      flexDirection:"column",
      textAlign:"center"
    }}>
      <h2 className='fw-bolder mb-5 pt-5 text-white'>Create a job-winning Resume in minutes</h2>
      <div className="container ">
        <div className="row  justify-content-center g-4 ">
          <div className="col-md-4">
            <div className="p-4 h-100 border bg-white rounded bg-opacity-75 ">
              <span className='badge bg-danger fs-6 px-3 py-2 mb-2'>Step 1</span>
              <h5 className='fw-bolder'>Add your information</h5>
              <p className='text-muted small'>Use smart sections with pre-written examples to fill quickly</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className='h-100 bg-white p-4 border rounded bg-opacity-75'>
              <span className='badge bg-success fs-6 px-3 py-2 mb-2'>Step 2</span>
              <h5 className='fw-bolder'>Download your Resume</h5>
              <p className='text-muted small'>Export your as PDF and apply right away!</p>
            </div>
          </div>

        </div>
        <Link to={"/form"} > <Button className='mt-3' size='large' variant='contained'color='primary'>LET'S START</Button></Link>
      </div>

    </div>
  )
}

export default ResumeGenerator
