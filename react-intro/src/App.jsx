import "./App.css"
import profile from "./assets/Kashif Pic.jpeg"

function intro() {
  return <>
    <h1 className="heading">M.Kashif</h1>
    <img src={profile} alt="My Profile" className="image" />
    <p>I'm Frontend Web Developer build responsive websites</p>
    <ul>
      <li>HTML5</li>
      <li>CSS3</li>
      <li>JavaScript</li>
      <li>React</li>
      <li>TypeScript</li>
      <li>Tailwind CSS</li>
    </ul>
    <footer>
      <p>Alright is reserved!</p>
    </footer>
  </>
}
export default intro