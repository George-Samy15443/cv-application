import { useState } from "react";

function App() {
  const [submit, setSubmit] = useState(false);
  const [info, setInfo] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInfo((prevInfo) => ({ ...prevInfo, [name]: value }));
  };

  return (
    <>
      <h1>CV Application</h1>
      {!submit && (
        <>
          <h3>General information</h3>
          <label htmlFor="name">Full name:</label>
          <br />
          <br />
          <input
            type="text"
            id="name"
            value={info.name}
            onChange={handleChange}
            name="name"
          />
          <br />
          <br />

          <label htmlFor="email">Email:</label>
          <br />
          <br />
          <input type="email" id="email" value={info.email} name="email" onChange={handleChange} />
          <br />
          <br />

          <label htmlFor="phone">Phone:</label>
          <br />
          <br />
          <input type="tel" id="phone" value={info.phone} name="phone" onChange={handleChange} />
          <br />
          <br />

          <h3>Education</h3>
          <br />
          <br />

          <label htmlFor="edu">School/Uni:</label>
          <br />
          <br />
          <input type="text" id="edu" name="edu" value={info.edu} onChange={handleChange} />
          <br />
          <br />

          <label htmlFor="eduTitle">Title of study:</label>
          <br />
          <br />
          <input
            type="text"
            id="eduTitle"
            name="eduTitle"
            value={info.eduTitle}
            onChange={handleChange}
          />
          <br />
          <br />

          <label htmlFor="eduDate">Date of study:</label>
          <br />
          <br />
          <input
            type="text"
            value={info.eduDate}
            id="eduDate"
            name="eduDate"
            placeholder="e.g. 2020-2024"
            onChange={handleChange}
          />
          <br />
          <br />

          <h3>Work experience</h3>
          <br />
          <br />

          <label htmlFor="companyName">Company:</label>
          <br />
          <br />
          <input
            type="text"
            value={info.companyName}
            id="companyName"
            name="companyName"
            onChange={handleChange}
          />
          <br />
          <br />

          <label htmlFor="position">Position:</label>
          <br />
          <br />
          <input
            type="text"
            value={info.position}
            id="position"
            name="position"
            onChange={handleChange}
          />
          <br />
          <br />

          <label htmlFor="responsibilites">Main responsibilities:</label>
          <br />
          <br />
          <input
            type="text"
            value={info.responsibilites}
            id="responsibilites"
            name="responsibilites"
            onChange={handleChange}
          />
          <br />
          <br />

          <label htmlFor="dateStarted">From:</label>
          <br />
          <br />
          <input
            type="date"
            value={info.dateStarted}
            id="dateStarted"
            name="dateStarted"
            onChange={handleChange}
          />
          <br />
          <br />

          <label htmlFor="dateEnded">Until:</label>
          <br />
          <br />
          <input
            type="date"
            value={info.dateEnded}
            id="dateEnded"
            name="dateEnded"
            onChange={handleChange}
          />
          <br />
          <br />

          <button
            type="button"
            onClick={() => {
              setSubmit(!submit);
            }}
          >
            Submit CV
          </button>
        </>
      )}
      {submit && (
        <>
          <h2>CV Preview</h2>
          <h3>General information</h3>
          {info.name && (
            <p>
              <strong>Full name:</strong>
              {info.name}
            </p>
          )}
          {info.email && (
            <p>
              <strong>Email:</strong>
              {info.email}
            </p>
          )}
          {info.phone && (
            <p>
              <strong>Phone:</strong>
              {info.phone}
            </p>
          )}
          <h3>Education</h3>
          {info.edu && <p><strong>School/Uni:</strong>{info.edu}</p>}
          {info.eduTitle && <p><strong>Title of study:</strong>{info.eduTitle}</p>}
          {info.eduDate && <p><strong>Date of study:</strong>{info.eduDate}</p>}
          <h3>Work experience</h3>
          {info.companyName && <p><strong>Company:</strong>{info.companyName}</p>}
          {info.position && <p><strong>Position:</strong>{info.position}</p>}
          {info.responsibilites && <p><strong>Main responsibilities:</strong>{info.responsibilites}</p>}
          {info.dateStarted && <p><strong>From:</strong>{info.dateStarted}</p>}
          {info.dateEnded && <p><strong>Until:</strong>{info.dateEnded}</p>}
          <button type="button" onClick={() => setSubmit(!submit)}>
            Edit CV
          </button>
        </>
      )}
    </>
  );
}

export default App;
