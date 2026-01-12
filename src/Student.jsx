//prop-type from node module - npm package name(name is fixed)
//PropTypes is JS object we import from package, 
//              contains validators, convention for libraries(can rename but dont)
//propTypes - A react property name, react looks for this key on a component
//             (react convention, case-sensitiv)


import PropTypes from 'prop-types' 
function Student(props){

    return(
        <div className="student">
            <p>Name: {props.name}</p>
            <p>Age: {props.age}</p>
            <p>Student: {props.IsStudent? "Yes":"No"}</p>
        </div>
    )
}
Student.propTypes = {
    name: PropTypes.string,
    age: PropTypes.number,
    IsStudent: PropTypes.bool,
}

//default props = default values for props in case they are not
//                 passed from the parent component
//                 name: "Guest"

Student.defaultProps = {
    name : "Guest",
    age: 0,
    isStudent :false,
}

export default Student;