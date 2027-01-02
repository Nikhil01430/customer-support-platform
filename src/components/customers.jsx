const customers = [
  { id: 1, name: "Asha Kumari", email: "asha@example.com" },
  { id: 2, name: "Ravi Singh", email: "ravi@example.com" },
];

export default function Customers() {
  return (
    <>
      <h2>Customers</h2>
      <ul>
        {customers.map((customer) => (
          <li key={customer.id}>
            <h3>{customer.name}</h3>
            <p>{customer.email}</p>
          </li>
        ))}
      </ul>
    </>
  );
}