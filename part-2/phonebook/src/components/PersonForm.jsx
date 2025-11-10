import InputPerson from './InputName'
import InputNumber from './InputNumber'

const PersonForm = (props) => {
    return (
        <form onSubmit={props.addPerson}>
            <InputPerson newName={props.newName} handleNameChange={props.handleNameChange} />
            <InputNumber newNumber={props.newNumber} handleNumberChange={props.handleNumberChange} />
            <div>
                <button type="submit">add</button>
            </div>
        </form>
    )
}

export default PersonForm