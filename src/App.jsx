import { useState, useEffect } from 'react'
import './App.css'
import axios from 'axios'

function App() {
  const [computer, setComputer] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("/machines.json");
        setComputer(response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData(); // ✅ now actually called
  }, []);

  /* useEffect(() => {
    // Fetch data using async/await = (new way)
    const fetchData = async () => {
      try {
        const response = await fetch("/machines.json");
        const data = await response.json();
        setComputer(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

   // Second useEffect for fetching data using .then() and .catch() = (old way)
  useEffect(() => {
    fetch('/machines.json')
      .then((response) => response.json())
      .then((data) => setComputer(data))
      .catch((error) => console.error("Error fetching data:", error));
  }, []); */

  return (
    <>
      <h1>Available Computers</h1>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Storage</th>
          </tr>
        </thead>
        <tbody>
          {computer.map((comp) => (
            <tr key={comp.id}>
              <td>{comp.name}</td>
              <td>{comp.price}</td>
              <td>{comp.storage}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

export default App
