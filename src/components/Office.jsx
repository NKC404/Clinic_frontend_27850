import { useState, useEffect } from 'react';
import axios from 'axios';

const API = 'http://localhost:8082/api/office';

function Office() {
  const [offName, setOffName] = useState('');
  const [offNumber, setOffNumber] = useState(0);
  const [offices, setOffices] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    getOffices();
  }, []);

  async function getOffices() {
    const response = await axios.get(API);
    setOffices(response.data);
  }

  async function saveOffice() {
    try {
      const response = await axios.post(API + '/save', {
        name: offName,
        officeNumber: offNumber,
      });

      if (response.status === 201) {
        alert('the office is saved successfuly');
        getOffices();
      } else {
        alert('Something happened');
      }
    } catch (error) {
      if (error.response && error.response.status === 409) {
        alert('This office number already exists');
      } else if (error.response && error.response.status === 400) {
        alert('Enter a name and a number greater than 0');
      } else {
        alert('Something happened');
      }
    }
  }

  async function deleteOffice(officeNumber) {
    if (window.confirm('Delete office ' + officeNumber + '?')) {
      try {
        const response = await axios.delete(API + '/' + officeNumber);

        if (response.status === 200) {
          alert('the office is deleted successfuly');
          getOffices();
        } else {
          alert('Something happened');
        }
      } catch (error) {
        if (error.response && error.response.status === 409) {
          alert('This office is assigned to a doctor, it cannot be deleted');
        } else if (error.response && error.response.status === 404) {
          alert('Office not found');
          getOffices();
        } else {
          alert('Something happened');
        }
      }
    }
  }

  const shownOffices = offices.filter(
    (office) =>
      office.name.toLowerCase().includes(search.toLowerCase()) ||
      String(office.officeNumber).includes(search)
  );

  return (
    <div className="container">
      <h1>Offices</h1>

      <div className="row">
        <input
          type="text"
          placeholder="Office name"
          value={offName}
          onChange={(e) => setOffName(e.target.value)}
        />
        <input
          type="number"
          value={offNumber}
          onChange={(e) => setOffNumber(e.target.value)}
        />
        <button onClick={saveOffice}>Save</button>
      </div>

      <div className="row">
        <input
          type="text"
          placeholder="Search by name or number"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <table>
        <thead>
          <tr>
            <th>Office Name</th>
            <th>Office Number</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {shownOffices.length === 0 ? (
            <tr>
              <td colSpan="3">No offices found</td>
            </tr>
          ) : (
            shownOffices.map((office) => (
              <tr key={office.id}>
                <td>{office.name}</td>
                <td>{office.officeNumber}</td>
                <td>
                  <button className="update">Update</button>
                  <button className="delete" onClick={() => deleteOffice(office.officeNumber)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Office;
