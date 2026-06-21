import './ReferralTable.css'

function ReferralTable({ referrals, onRowClick }) {
  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Service</th>
            <th>Date</th>
            <th>Profit</th>
          </tr>
        </thead>
        <tbody>
          {referrals.map((item) => (
            <tr key={item.id} onClick={() => onRowClick(item.id)} className="table-row">
              <td>{item.name}</td>
              <td>{item.serviceName}</td>
              <td>{item.date}</td>
              <td>{item.profit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ReferralTable
