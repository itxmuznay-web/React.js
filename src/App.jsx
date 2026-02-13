import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Hi,I'm Muznay Wasif</h1>
      <p>Full-Stack Web Development is the process of building both the frontend (what users see) and backend (server and database) of a website or web application. To start, you need a strong foundation in HTML, CSS, and JavaScript, which allow you to structure, style, and add interactivity to web pages. Once the basics are clear, you can move to modern frontend development using libraries and frameworks like React.js, along with CSS frameworks such as Tailwind or Bootstrap, to create responsive and dynamic interfaces. After mastering the frontend, learning backend technologies is essential. This includes Node.js for server-side JavaScript, Express.js for routing, and databases like MongoDB for storing and managing data</p>
      <ul>
        <li>HTMl</li>
        <li>CSS</li>
        <li>JavaScript</li>
        <li>React</li>
        <li>Node.js</li>
      </ul>
      <h2>Technology Table</h2>
      <table>
        <tr>
            <th>No.</th>
            <th>Technology</th>
            <th>Type</th>
        </tr>
        <tr>
            <td>1</td>
            <td>HTML</td>
            <td>Markup</td>
        </tr>
        <tr>
            <td>2</td>
            <td>CSS</td>
            <td>Styling</td>
        </tr>
        <tr>
            <td>3</td>
            <td>JavaScript</td>
            <td>Scripting</td>
        </tr>
        <tr>
            <td>4</td>
            <td>React</td>
            <td>Frontend Library</td>
        </tr>
        <tr>
            <td>5</td>
            <td>Node.js</td>
            <td>Backend</td>
        </tr>
    </table>
    <iframe src="https://youtu.be/3ryID_SwU5E?si=ZlekQjX2uH9pvZgw" frameborder="0"></iframe>
    <h2>Contact Us</h2>
 <form action="">
  <label htmlFor="name">Name:</label><br/>
  <input type="text" name="name" id="name" required /><br /><br />
   <label for="email">Email:</label><br></br>
<input type="email" name="email" id="email" required /><br /><br />
<label forr="subject">Subject:</label><br /><br />
<input type="Subject" name="subject" id="subject" /><br />
<label for="message">Message:</label><br /><br />
        <textarea id="message" name="message" rows="5" required></textarea><br></br>
        <button type="submit">Send Message</button>
 </form>
 <h3>Google Map</h3>
 <iframe src="https://maps.app.goo.gl/wJTc2wmnKbxYB92P7" ></iframe>
    </>
  )
}

export default App
