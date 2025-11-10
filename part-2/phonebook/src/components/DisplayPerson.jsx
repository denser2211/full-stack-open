import Person from './Person'

const DisplayPerson = ({ persons }) => {
  return (
    <div>
        {persons.map(person => (
        <Person key={person.name} person={person} />
      ))}
    </div>
  )
}

export default DisplayPerson