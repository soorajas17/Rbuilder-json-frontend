import React, { useEffect, useState } from 'react'
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
import { deleteResumeAPI, getAllResumeAPI } from '../service/allApi';
import { MdDelete } from "react-icons/md";

function History() {

  const [resumeData, setResumeData] = useState([])

  const getResume = async () => {
    // api call
    try {
      const result = await getAllResumeAPI()
      console.log(result);
      setResumeData(result.data)
    } catch (error) {
      console.log(error);
    }

  }

  console.log(resumeData);

  // delete

  const handleDeleteResume = async (id) => {
    console.log(id);
    try {
      const result = await deleteResumeAPI(id)
      console.log(result);
      getResume()
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getResume()
  }, [])

  return (
    <div className=' container py-3'>
      <h2 className='text-center py-4'>Resume Downloaded History</h2>
      <div className=" d-flex justify-content-end me-4 mb-3">
        <Link to={'/'}><button className='btn btn-danger'>Back</button></Link>
      </div>
      <div className="row">
        {
          resumeData?.length > 0 ? (
            resumeData?.map((item) => (
              <div className="col-md-3 mb-3">
                <Card style={{ width: '18rem' }}>
                  <Card.Body>
                    <div className="d-flex justify-content-between">
                      <Card.Title>{item?.name}</Card.Title>
                      <span className='btn' onClick={() => handleDeleteResume(item?.id)} ><MdDelete className='fs-4 ' /></span>
                    </div>
                    <Card.Subtitle className="mb-2 text-muted">{item?.jobTitle}</Card.Subtitle>
                    <Card.Title>{item?.courseName}</Card.Title>
                    <Card.Subtitle className="mb-2 text-muted">{item?.college} | {item?.university} | {item?.year}</Card.Subtitle>
                  </Card.Body>
                </Card>
              </div>
            ))
          )
            : "No resumes Added"
        }
      </div>
    </div>

  )
}

export default History
