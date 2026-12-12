import './App.css'

const records = [
  { id: 'REC-1042', name: 'Avery Johnson', status: 'Active', updated: 'Today' },
  { id: 'REC-1041', name: 'Morgan Lee', status: 'Pending', updated: 'Yesterday' },
  { id: 'REC-1040', name: 'Taylor Kim', status: 'Active', updated: 'May 18, 2025' },
  { id: 'REC-1039', name: 'Jordan Smith', status: 'Inactive', updated: 'May 16, 2025' },
  { id: 'REC-1038', name: 'Casey Patel', status: 'Active', updated: 'May 14, 2025' },
]

function App() {
  return (
    <main>
      <header>
        <h1>Records</h1>
        <p>Browse and manage your records.</p>
      </header>

      <section aria-labelledby="records-heading">
        <h2 id="records-heading">All records</h2>
        <p>Showing 1–5 of 40</p>

        <table>
          <thead>
            <tr>
              <th scope="col">Record</th>
              <th scope="col">Name</th>
              <th scope="col">Status</th>
              <th scope="col">Last updated</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record) => (
              <tr key={record.id}>
                <td>{record.id}</td>
                <td>{record.name}</td>
                <td>{record.status}</td>
                <td>{record.updated}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <nav aria-label="Records pages">
          <p>Page 1 of 8</p>
          <button type="button" disabled>Previous</button>
          <button type="button" aria-current="page">1</button>
          <button type="button">2</button>
          <button type="button">3</button>
          <span aria-hidden="true">...</span>
          <button type="button">8</button>
          <button type="button">Next</button>
        </nav>
      </section>
    </main>
  )
}

export default App
