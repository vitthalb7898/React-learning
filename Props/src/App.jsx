
//number prop type



// const Age = (props) => <div>The person is {props.age} years old.</div>
// const Weight = (props) => (
//   <p>The weight of the object on earth is {props.weight} N.</p>
// )

// // The App, or the parent or the container component
// // Functional Component
// const App = () => {
//   let currentYear = 2020
//   let birthYear = 1820
//   const age = currentYear - birthYear
//   const gravity = 9.81
//   const mass = 75

//   return (
//     <div className='app'>
//       <Age age={age} />
//       <Weight weight={gravity * mass} />
//     </div>
//   )
// }



// boolean prop type

// const Status = (props) => {
//   // ternary operator to check the status of the person
//   let status = props.status ? 'Old enough to drive' : 'Too young for driving'
//   return <p>{status}</p>
// }

// // The App, or the parent or the container component
// // Functional Component
// const App = () => {
//   let currentYear = 2020
//   let birthYear = 2015
//   const age = currentYear - birthYear // 15 years

//   let status = age >= 18

//   return (
//     <div className='app'>
//       <Status status={status} />
//     </div>
//   )
// }


// Array prop type


// const Skills = (props) => <ul>{props.skills}</ul>

// const App = () => (
//   <div className='app'>
//     <Skills skills={['HTML', 'CSS', 'JavaScript']} />
//   </div>
// )

//To modify it using map

// const Skills = (props) => {
//   // modifying the skills array
//   const skillList = props.skills.map((skill) => <li>{skill}</li>) // we use curly brackets in skill because we pass js value in jsx ;
//   return <ul>{skillList}</ul>
// }

// const App = () => (
//   <div className='app'>
//     <Skills skills={['HTML', 'CSS', 'JavaScript']} />
//   </div>
// )


//Object as a prop


// const showDate = (time) => {
//   const months = [
//     'January',
//     'February',
//     'March',
//     'April',
//     'May',
//     'June',
//     'July',
//     'August',
//     'September',
//     'October',
//     'November',
//     'December',
//   ]

//   const month = months[time.getMonth()].slice(0,3);
//   const date = time.getDate();
//   const year = time.getFullYear()

//   return `${date} ${month} ${year}`
// }

// const Showpage=(props)=>{
  
//   return(
//     <div>
//       <h1>{props.data.welcome}</h1>
//       <h2>{props.data.title}</h2>
//       <h3>{props.data.author}</h3>
//       <h4>{showDate(props.data.date)}</h4>
//     </div>
//   )
      

// }

// const App =() =>{
//   const data = {
//     welcome : 'Welcom to my coding journey',
//     title : 'Hello doston',
//     author : 'Vitthal Bhalot',
//     date : new Date()
//   }
//   return <div>
//     <Showpage data = {data}/>
//   </div>
// }


// function as a prop

const Button = (props) =>{
  
  return (
    <button onClick={props.data.onClick}>{props.data.title}</button>
  )
}

const App =()=>{
  const data = {
     onClick() {
      return alert("HI")
    },
    title : 'click me'

  }
  
  return (
    <Button data = {data}></Button>
  )
}

export default App
