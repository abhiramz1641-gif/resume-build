import React, { useEffect } from 'react'
import { Button } from '@mui/material';
import { RiFileEditFill } from "react-icons/ri";
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import { useState } from 'react';
import { getAResumeAPI, updateAResumeAPI } from '../services/allAPI';
import Swal from 'sweetalert2'


const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  maxHeight: "80vh",
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  overflowY: "auto",
};



const Edit = ({ resumeId ,onUpdate}) => {

  console.log(resumeId);


  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);



  const [addSkill, setAddSkill] = useState("")



  const [resData, setResData] = useState({
    personalDetails: {
      name: "",
      jobTitle: "",
      location: "",
      email: "",
      phone: "",
      github: "",
      linkedIN: "",
      portfolio: ""
    },
    education: {
      course: "",
      college: "",
      university: "",
      yop: ""
    },
    experiance: {
      jobname: "",
      company: "",
      joblocation: "",
      duration: "",
    },
    skills: [],
    summary: ""

  })

  const getAResume = async () => {

    const result = await getAResumeAPI(resumeId)
    console.log(result);
    setResData(result.data)

  }
  console.log(resData);


  const updateResume = async () => {

    const result = await updateAResumeAPI(resumeId, resData)
    console.log(result);
    if (result.status == 200) {
      Swal.fire({
        title: 'Success',
        text: 'Resume Updated Successfuly',
        icon: 'success',
        confirmButtonText: 'Back'
      })
      handleClose()
      onUpdate(result.data)
    } else {
      Swal.fire({
        title: 'Error',
        text: 'Error',
        icon: 'Error',
        confirmButtonText: 'Back'
      })
      handleClose()

    }


  }

  const addSkilll = (skill) => {
    if (resData.skills.includes(skill)) {
      alert("Skill already exist")
    } else {
      setResData(data => ({ ...data, skills: [...data.skills, skill] }))
    }


  }

  const handleRemoveSkill = (data) => {

    setResData({ ...resData, skills: resData.skills.filter(item => item !== data) })

  }



  useEffect(() => {

    getAResume()

  }, [resumeId])






  return (
    <div>
      <Button onClick={handleOpen} className=' fs-3'><RiFileEditFill /></Button>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography
            id="modal-modal-title"
            variant="h6"
            component="h2"
          >
            Edit Details
          </Typography>
          <Typography
            id="modal-modal-description"
            sx={{ mt: 4 }}
          >
            <div>
              <h3>Personal Information</h3>
              <div className='d-flex row ms-2'>
                <TextField
                  value={resData?.personalDetails?.name}
                  onChange={e => setResData({ ...resData, personalDetails: { ...resData.personalDetails, name: e.target.value } })}
                  id="standard-name"
                  label="Name"
                  variant="standard"
                />
                <TextField onChange={e => setResData({ ...resData, personalDetails: { ...resData.personalDetails, jobTitle: e.target.value } })} value={resData?.personalDetails?.jobTitle} id="standard-job" label="Job Title" variant="standard" />
                <TextField onChange={e => setResData({ ...resData, personalDetails: { ...resData.personalDetails, location: e.target.value } })} value={resData?.personalDetails?.location} id="standard-location" label="Location" variant="standard" />

              </div>
            </div>
          </Typography>
          <Typography
            id="modal-modal-description"
            sx={{ mt: 4 }}
          >

            <div>
              <h3>Contact Information</h3>
              <div className=' d-flex row ms-2'>
                <TextField onChange={e => setResData({ ...resData, personalDetails: { ...resData.personalDetails, email: e.target.value } })} value={resData?.personalDetails?.email} id="standard-email" label="Email" variant="standard" />
                <TextField onChange={e => setResData({ ...resData, personalDetails: { ...resData.personalDetails, phone: e.target.value } })} value={resData?.personalDetails?.phone} id="standard-phone" label="Phone Number" variant="standard" />
                <TextField onChange={e => setResData({ ...resData, personalDetails: { ...resData.personalDetails, github: e.target.value } })} value={resData?.personalDetails?.github} id="standard-github" label="Github Link" variant="standard" />
                <TextField onChange={e => setResData({ ...resData, personalDetails: { ...resData.personalDetails, linkedIN: e.target.value } })} value={resData?.personalDetails?.linkedIN} id="standard-linkedin" label="Linkedin Profile Link" variant="standard" />
                <TextField onChange={e => setResData({ ...resData, personalDetails: { ...resData.personalDetails, portfolio: e.target.value } })} value={resData?.personalDetails?.portfolio} id="standard-portfolio" label="Portfolio Link" variant="standard" />

              </div>
            </div>
          </Typography>
          <Typography
            id="modal-modal-description"
            sx={{ mt: 4 }}
          >

            <div>
              <h3>Education</h3>
              <div className=' d-flex row ms-2'>
                <TextField onChange={e => setResData({ ...resData, education: { ...resData.education, course: e.target.value } })} value={resData?.education?.course} id="standard-course" label="Course" variant="standard" />
                <TextField onChange={e => setResData({ ...resData, education: { ...resData.education, college: e.target.value } })} value={resData?.education?.college} id="standard-college" label="College" variant="standard" />
                <TextField onChange={e => setResData({ ...resData, education: { ...resData.education, university: e.target.value } })} value={resData?.education?.university} id="standard-university" label="University" variant="standard" />
                <TextField onChange={e => setResData({ ...resData, education: { ...resData.education, yop: e.target.value } })} value={resData?.education?.yop} id="standard-year" label="Year of passout" variant="standard" />

              </div>
            </div>

          </Typography>
          <Typography
            id="modal-modal-description"
            sx={{ mt: 4 }}
          >

            <div>
              <h3>Work Experiance</h3>
              <div className=' d-flex row ms-2'>
                <TextField onChange={e => setResData({ ...resData, experiance: { ...resData.experiance, jobname: e.target.value } })} value={resData?.experiance?.jobname} id="standard-jobName" label="Job or Internship" variant="standard" />
                <TextField onChange={e => setResData({ ...resData, experiance: { ...resData.experiance, company: e.target.value } })} value={resData?.experiance?.company} id="standard-company" label="Company name" variant="standard" />
                <TextField onChange={e => setResData({ ...resData, experiance: { ...resData.experiance, joblocation: e.target.value } })} value={resData?.experiance?.joblocation} id="standard-jobLocation" label="Location" variant="standard" />
                <TextField onChange={e => setResData({ ...resData, experiance: { ...resData.experiance, duration: e.target.value } })} value={resData?.experiance?.duration} id="standard-duration" label="Duration" variant="standard" />

              </div>
            </div>

          </Typography>
          <Typography
            id="modal-modal-description"
            sx={{ mt: 4 }}
          >

            <div className=' ps-2'>
              <h3>Skills</h3>
              <Box sx={{ width: '100%' }}>
                <Stack spacing={2}>
                  <TextField onChange={e => setAddSkill(e.target.value)} id="standard-skills" label="Add Skill" variant="standard" />
                  <Button onClick={() => addSkilll(addSkill)} sx={{ maxWidth: "40px" }} variant='text'>Add</Button>
                </Stack>
                {/* <div>
                  <h5>Suggetions:</h5>
                  <Button onClick={() => addSkilll(item)} variant="outlined" size='small'>React</Button>
                </div> */}
                <div>
                  <h5 className=' mt-4'>Added Skills</h5>
                  {
                    resData?.skills?.length > 0 ? resData?.skills?.map((item, index) => (
                      <span key={index} className=' btn btn-primary p-1 ps-2 pe-0 me-1'>{item} <button onClick={() => handleRemoveSkill(item)} className=' ms-2 btn btn-danger ps-1 pe-1 me-2 pt-0 pb-0 text-white'>X</button></span>
                    )) : ""
                  }
                </div>
              </Box>
            </div>

          </Typography>
          <Typography
            id="modal-modal-description"
            sx={{ mt: 4 }}
          >

            <div>
              <h3>Professional Summary</h3>
              <div className=' d-flex row p-3'>
                <TextField
                  onChange={e => setResData({ ...resData, summary: e.target.value })}
                  value={resData?.summary}
                  id="standard-multiline-static"
                  label="Write a short summary of yourself"
                  multiline
                  rows={4}
                  defaultValue="Eg: I am passionate professional full stack developer."
                  variant="standard"
                />
              </div>
            </div>
          </Typography>
          <Button onClick={updateResume}>Update</Button>
        </Box>
      </Modal>
    </div>
  )
}

export default Edit