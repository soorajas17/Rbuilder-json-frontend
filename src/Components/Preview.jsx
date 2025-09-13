import React from 'react'
import Divider from '@mui/material/Divider';
import { FaDownload } from "react-icons/fa";
import { RiHistoryFill } from "react-icons/ri";
import Edit from './Edit';
import { Link } from 'react-router-dom';
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

function Preview({ resumeData, editId, setResumeData,isFinished }) {
  console.log(resumeData);

  const downloadPdf = async () => {
    const input = document.getElementById("result")
    const canvas = await html2canvas(input, { scale: 2 }) // convert the selected html to canvas screen shot
    const imgData = canvas.toDataURL("image/png") // conver canvas into image url

    // create pdf
    const pdf = new jsPDF("p", "mm", "a4")
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width
    pdf.addImage(imgData, "png", 0, 0, pdfWidth, pdfHeight)
    pdf.save("resume.pdf")
  }

  return (
    <>
      <div className="d-flex justify-content-end gap-2 ">
        { isFinished &&
          <div className='d-flex gap-2'>
            <button onClick={downloadPdf} className='btn btn-primary '><FaDownload /></button>
            <Edit editId={editId} setResumeData={setResumeData} />
          </div>
        }
        <Link to={'/history'}> <button className='btn btn-primary'><RiHistoryFill /></button></Link>
        <Link to={'/'}><button className='btn btn-primary'>Back</button></Link>
      </div>
      <div id='result' className='mx-5 my-3 shadow px-5 pb-4 rounded-4'>
        <div className="text-center">
          <h2 className=' pt-3'>{resumeData?.name || "Your Name"}</h2>
          <span className=' text-primary pt-2'>{resumeData?.jobTitle || "Job Role"}</span>
        </div>
        <div className="text-center mt-2">
          <h6>{resumeData?.phoneNumber || "8590355894"} | {resumeData?.email || "youremail@gamil.com"}| {resumeData?.location || "Location"}</h6>
        </div>
        <div className="mt-2 text-center">
          <a className='me-3 ms-3' href={resumeData.github} target='_blank'>Github</a>|
          <a className='me-3 ms-3' href={resumeData.linkedin} target='_blank'>Linkedin</a>|
          <a className='me-3 ms-3' href={resumeData.portfolio} target='_blank'>Portfolio</a>
        </div>
        <div className="mt-3">
          <Divider>Summary</Divider>
          <p style={{ textAlign: "justify" }}>{resumeData?.summary || "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. "}</p>
        </div>
        <div className="mt-3 text-center">
          <Divider>Education</Divider>
          <h6 className='mt-2'>{resumeData?.courseName || "courseName"}</h6>
          <h6>{resumeData?.college || "college"} | {resumeData?.university || "university"} | {resumeData?.year || "year"}</h6>
        </div>

        <div className="mt-3 text-center">
          <Divider>Professional Experience</Divider>
          <h6 className='mt-2'>{resumeData?.jobRole || "Job Role"}</h6>
          <h6>{resumeData?.company || "company"} | {resumeData?.companyLocation || "companyLocation"} | {resumeData?.duration || "duration"}</h6>
        </div>

        <div className="mt-3 text-center">
          <Divider>Skills</Divider>
          <div className="m-2">
            {
              resumeData.skills?.map((item) => (
                <button className='btn btn-success me-3 mt-3'>{item}</button>
              ))
            }
          </div>
        </div>
      </div>


    </>
  )
}

export default Preview
