import { useState } from "react"

function App() {
  const [submit, setSubmit] = useState(false)
  const [info, setInfo]  = useState({
    name: '',
    email: '',
    Phone: '',
    edu: '',
    eduTitle: '',
    eduDate: '',
    companyName: '',
    position: '',
    mainResponsibilities: '',
    dateStarted: '',
    dateEnded: ''
  })

  const handleChange = (e, info){
    setInfo((prevInfo) => ({...prevInfo, info: e.target.value}))
  }

  return (
    <>
      <h1>CV Application</h1>
      {!submit && <>
        <h3>General information</h3>
        <label htmlFor="name">Full name:</label><br /><br />
        <input  type="text" id="name" value={info.name} onChange={(e) => handleChange(e, 'name')} name="name"/><br /><br />
        
        <label htmlFor="email">Email:</label><br /><br />
        <input  type="email" id="email" name="email"/><br /><br />
        
        <label htmlFor="phone">Phone:</label><br /><br />
        <input  type="tel" id="phone" name="phone"/><br /><br />
        
        <h3>Education</h3><br /><br />
        
        <label htmlFor="edu">School/Uni:</label><br /><br />
        <input  type="text" id="edu" name="edu"/><br /><br />
        
        <label htmlFor="eduTitle">Title of study:</label><br /><br />
        <input  type="text" id="eduTitle" name="eduTitle"/><br /><br />

        <label htmlFor="eduDate">Date of study:</label><br /><br />
        <input  type="text" id="eduDate" name="eduDate" placeholder="e.g. 2020-2024"/><br /><br />

        <h3>Work experience</h3><br /><br />

        <label htmlFor="companyName">Company:</label><br /><br />
        <input  type="text" id="companyName" name="companyName"/><br /><br />

        <label htmlFor="position">Position:</label><br /><br />
        <input  type="text" id="position" name="position"/><br /><br />

        <label htmlFor="responsibilites">Main responsibilities:</label><br /><br />
        <input  type="text" id="responsibilites" name="responsibilites"/><br /><br />

        <label htmlFor="dateStarted">From:</label><br /><br />
        <input  type="date" id="dateStarted" name="dateStarted"/><br /><br />

        <label htmlFor="dateEnded">Until:</label><br /><br />
        <input  type="date" id="dateEnded" name="dateEnded"/><br /><br />

        <button type="button" onClick={() => {setSubmit(!submit)}}>Submit CV</button>
      </>}
      {submit && <>
        <h2>CV Preview</h2>
        <h3>General information</h3>
        <h3>Education</h3>
        <h3>Work experience</h3>
        <button type="button" onClick={() => setSubmit(!submit)}>Edit CV</button>
      </>}

    </>
  )
}

export default App
