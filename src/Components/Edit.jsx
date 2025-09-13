import React from 'react'
import { FaEdit } from "react-icons/fa";
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import { getAResumeAPI, updateAResumeAPI } from '../service/allApi';
import { MdDelete } from "react-icons/md";
import { toast } from 'react-toastify';


function Edit({ editId, setResumeData }) {
    console.log(editId);

    const [editInputSkill, setEditInputSkill] = useState("")

    const [editResumeData, setEditResumeData] = useState({
        name: "",
        jobTitle: "",
        location: "",
        email: "",
        phoneNumber: "",
        github: "",
        linkedin: "",
        portfolio: "",
        courseName: "",
        college: "",
        university: "",
        year: "",
        jobRole: "",
        company: "",
        companyLocation: "",
        duration: "",
        skills: [],
        summary: "",
        id: ""
    })

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => {
        setShow(true);
        getEditResume()
    }
    const getEditResume = async () => {
        try {
            const result = await getAResumeAPI(editId)
            console.log(result);
            setEditResumeData(result.data)
        } catch (error) {
            console.log(error);
        }
    }
    console.log(editResumeData);

    // delete skill
    const handleDeleteSkill = (deleteSkill) => {
        console.log(`delete:`, deleteSkill);
        setEditResumeData({ ...editResumeData, skills: editResumeData.skills.filter((item) => item !== deleteSkill) })
    }

    // addskill
    const addSkill = (addSkill) => {
        console.log("Added skill from add function", addSkill);
        if (!addSkill) {
            toast.warning("Fill the skill")
        } else {
            if (editResumeData.skills.includes(addSkill)) {
                toast.warning(`skill already added`)
            } else {
                setEditResumeData({ ...editResumeData, skills: [...editResumeData.skills, addSkill] })
            }
            setEditInputSkill("")
        }
    }

    // handleUpdate
    const handleUpdate = async () => {
        const {
            skills,
            name,
            jobTitle,
            location,
            email,
            phoneNumber,
            github,
            linkedin,
            portfolio,
            courseName,
            college,
            university,
            year,
            jobRole,
            company,
            companyLocation,
            duration,
            summary
        } = editResumeData

        if (!skills.length || !name || !jobTitle || !location || !email || !phoneNumber || !github || !linkedin || !portfolio || !courseName || !college || !university || !year || !jobRole || !company || !companyLocation || !duration || !summary) {
            toast.error(`fill the form completely`)
        } else {
            try {
                const result = await updateAResumeAPI(editId, editResumeData)
                console.log(result);
                setResumeData(result.data)
                handleClose()
            } catch (error) {
                console.log(error);
            }
        }

    }

    return (
        <div>

            <button className='btn btn-primary' onClick={handleShow}>
                <FaEdit />
            </button>

            <Modal
                show={show}
                onHide={handleClose}
                backdrop="static"
                keyboard={false}
            >
                <Modal.Header closeButton>
                    <Modal.Title>Resume Edit</Modal.Title>
                </Modal.Header>
                <Modal.Body>

                    <div className="mt-3">
                        <h5>Personal Information</h5>
                        <Grid container spacing={2}>
                            <Grid size={12}>
                                <TextField
                                    id="standard-multiline-flexible"
                                    label="Full Name"
                                    multiline
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.name}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, name: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    id="standard-multiline-flexible"
                                    label="Job Title"
                                    multiline
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.jobTitle}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, jobTitle: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    id="standard-multiline-flexible"
                                    label="Location"
                                    multiline
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.location}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, location: e.target.value })}
                                />
                            </Grid>
                        </Grid>
                    </div>

                    <div className="mt-3">

                        <h5>Contact Detailes</h5>
                        <Grid container spacing={2}>
                            <Grid size={12}>
                                <TextField
                                    id="standard-multiline-flexible"
                                    label="Email"
                                    multiline
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.email}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, email: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    id="standard-multiline-flexible"
                                    label="Phone Number"
                                    multiline
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.phoneNumber}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, phoneNumber: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    id="standard-multiline-flexible"
                                    label="Github Link"
                                    multiline
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.github}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, github: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    id="standard-multiline-flexible"
                                    label="Linkedin Link"
                                    multiline
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.linkedin}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, linkedin: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    id="standard-multiline-flexible"
                                    label="Portfolio Link"
                                    multiline
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.portfolio}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, portfolio: e.target.value })}
                                />
                            </Grid>
                        </Grid>
                    </div>

                    <div className="mt-3">
                        <h5>Education detailes</h5>
                        <Grid container spacing={2}>
                            <Grid size={12}>
                                <TextField
                                    id="standard-multiline-flexible"
                                    label="Course Name"
                                    multiline
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.courseName}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, courseName: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    id="standard-multiline-flexible"
                                    label="College Name"
                                    multiline
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.college}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, college: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    id="standard-multiline-flexible"
                                    label="University"
                                    multiline
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.university}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, university: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    id="standard-multiline-flexible"
                                    label="Year of Passout"
                                    multiline
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.year}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, year: e.target.value })}
                                />
                            </Grid>
                        </Grid>
                    </div>

                    <div className="mt-3">
                        <h5>Work Experience</h5>
                        <Grid container spacing={2}>
                            <Grid size={12}>
                                <TextField
                                    id="standard-multiline-flexible"
                                    label="Job or Internship"
                                    multiline
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.jobRole}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, jobRole: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    id="standard-multiline-flexible"
                                    label="Company Name"
                                    multiline
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.company}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, company: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    id="standard-multiline-flexible"
                                    label="Location"
                                    multiline
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.companyLocation}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, companyLocation: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    id="standard-multiline-flexible"
                                    label="Duration"
                                    multiline
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.duration}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, duration: e.target.value })}
                                />
                            </Grid>
                        </Grid>
                    </div>


                    <div className="mt-3">
                        <h5>Skills</h5>
                        <Grid container spacing={2}>
                            <Grid size={12}>
                                <TextField
                                    id="standard-multiline-flexible"
                                    label="Add Skill"
                                    multiline
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editInputSkill}
                                    onChange={(e) => setEditInputSkill(e.target.value)}
                                />
                                <Button onClick={() => addSkill(editInputSkill)} className='mt-3' variant='outlined'>ADD +</Button>

                                <div className='mt-3'>
                                    <h5>Selected skills</h5>
                                    <div>
                                        {
                                            editResumeData?.skills.map((item) => (
                                                <span className='btn btn-success mb-3 me-2'>{item}
                                                    <Button onClick={() => handleDeleteSkill(item)} className='ms-3 me-2 text-dark border' variant='outlined'><MdDelete /></Button>
                                                </span>
                                            ))
                                        }

                                    </div>
                                    <div className="mt-3">
                                        <h3>Added Skills:</h3>
                                    </div>
                                </div>
                            </Grid>
                        </Grid>
                    </div>

                    <div className="mt-3">
                        <h5>Professional Summary</h5>
                        <Grid container spacing={2}>
                            <Grid size={12}>
                                <TextField
                                    id="standard-multiline-flexible"
                                    label="Write a short summary of yourself"
                                    multiline
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    rows={4}
                                    value={editResumeData?.summary}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, summary: e.target.value })}
                                />
                            </Grid>
                        </Grid>
                    </div>


                </Modal.Body>
                <Modal.Footer>
                    <button className='btn btn-danger' onClick={handleClose}>
                        Close
                    </button>
                    <button onClick={handleUpdate} className='btn btn-success'>Update</button>
                </Modal.Footer>
            </Modal>
        </div>
    )
}

export default Edit
