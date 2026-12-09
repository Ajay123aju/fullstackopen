
const Persons = ({ persons, handleDelete }) => (
  <div>
    {persons.map((person) => (
      <div key={person.id}>
        {person.name} {person.number}{' '}
        <button onClick={() => handleDelete(person)}>delete</button>
      </div>
    ))}
  </div>
)

export default Persons
