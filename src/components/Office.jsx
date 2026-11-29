import { useState, useEffect } from 'react';
import axios from 'axios';

function Office() {
  const [offName, setOffName] = useState('');
  const [offNumber, setOffNumber] = useState(0);
  const [offices, setOffices] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    getOffices();
  }, []);

  async function getOffices() {
    const response = await axios.get('http://localhost:8082/api/office/all');
    setOffices(response.data);
  }

  async function searchOffices() {
    const response = await axios.get('http://localhost:8082/api/office/search', {
      params: { keyword: search },
    });
    setOffices(response.data);
  }

  async function saveOffice() {
    const response = await axios.post('http://localhost:8082/api/office/save', {
      name: offName,
      officeNumber: offNumber,
    });

    if (response.status === 200) {
      alert('the office is saved successfuly');
      getOffices();
    } else {
      alert('Something happened');
    }
  }

  async function deleteOffice(officeNumber) {
    if (window.confirm('Delete office ' + officeNumber + '?')) {
      const response = await axios.delete('http://localhost:8082/api/office/' + officeNumber);

      if (response.status === 200) {
        alert('the office is deleted successfuly');
        searchOffices();
      } else {
        alert('Something happened');
      }
    }
  }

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
        <button onClick={searchOffices}>Search</button>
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
          {offices.length === 0 ? (
            <tr>
              <td colSpan="3">No offices found</td>
            </tr>
          ) : (
            offices.map((office) => (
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
