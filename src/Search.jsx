
import  { useState } from "react";

const Search = ({ correspondenceData }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredData, setFilteredData] = useState(correspondenceData);

  const handleSearch = () => {
    const lowerSearch = searchTerm.toLowerCase();
    const result = correspondenceData.filter(item =>
      Object.values(item).some(value =>
        String(value).toLowerCase().includes(lowerSearch)
      )
    );
    setFilteredData(result);
  };

  return (
    <div>
      <h2>Search Correspondence</h2>
      <input
        type="text"
        placeholder="Search by ID, Date, Subject, Department, Sender/Recipient, Status"
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>

      <table>
        <thead>
          <tr>
            <th>ID</th><th>Date</th><th>Sender</th><th>Recipient</th>
            <th>Subject</th><th>Department</th><th>Status</th><th>Attachment</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.length > 0 ? (
            filteredData.map((item, index) => (
              <tr key={index}>
                <td>{item.ID}</td>
                <td>{item.Date}</td>
                <td>{item.Sender}</td>
                <td>{item.Recipient}</td>
                <td>{item.Subject}</td>
                <td>{item.Department}</td>
                <td>{item.Status}</td>
                <td><a href={item.Attachment}>View</a></td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8">No results found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Search;

