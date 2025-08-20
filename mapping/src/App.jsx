

// Mapping a array

// const Numbers = ({ numbers }) => {
//   // modifying array to array of li JSX
//   const list = numbers.map((number) => <li>{number}</li>)
//   return list
// }

// // App component

// const App = () => {
//   const numbers = [1, 2, 3, 4, 5] // js element

//   return (
//     <div className='container'>
//       <div>
//         <h1>Numbers List</h1>
//         <ul>
//           <Numbers numbers={numbers} />
//         </ul>
//       </div>
//     </div>
//   )
// }



// Mapping a array of array

// const skills = [
//   ['HTML', 10],
//   ['CSS', 7],
//   ['JavaScript', 9],
//   ['React', 8],
// ]

// const Skill=({skill})=>{
//   const [tech ,level] = skill;
//   return <li>
//     {tech} {level}
//   </li>
// }


// const Skills =({skills})=>{
// const list = skills.map((elem) => <Skill skill ={elem}/>)
// return (
//   <ul>{list}</ul>
// )
// }

// const App =()=> {
//   return <div>
//     <Skills skills={skills}></Skills>
//   </div>
// }

// Mapping array of object

// const countries = [
//   { name: 'Finland', city: 'Helsinki' },
//   { name: 'Sweden', city: 'Stockholm' },
//   { name: 'Denmark', city: 'Copenhagen' },
//   { name: 'Norway', city: 'Oslo' },
//   { name: 'Iceland', city: 'Reykjavík' },


// ]

// const Country=({country : {name , city}}) =>{
// return <div>
//   <h2>{name}</h2>
//   <small>{city}</small> 
// </div>
// }
// const Countries =({countries})=>{
//   const list = countries.map((elem)=> <Country country = {elem}/>)
//   return <div>
//     {list}
//   </div>
// }

// const App =() =>{
//   return <div>
//     <h1>Countries List</h1>
//     <Countries countries ={countries}></Countries>
//   </div>
// }

// Key in mapping array



// const Numbers = ({ numbers }) => {
//   // modifying array to array of li JSX
//   const list = numbers.map((num) => <li key={num}>{num}</li>)
//   return list
// }

// const App = () => {
//   const numbers = [1, 2, 3, 4, 5]

//   return (
//     <div className='container'>
//       <div>
//         <h1>Numbers List</h1>
//         <ul>
//           <Numbers numbers={numbers} />
//         </ul>
//       </div>
//     </div>
//   )
// }


// 

// const countries = [
//   { name: 'Finland', city: 'Helsinki' },
//   { name: 'Sweden', city: 'Stockholm' },
//   { name: 'Denmark', city: 'Copenhagen' },
//   { name: 'Norway', city: 'Oslo' },
//   { name: 'Iceland', city: 'Reykjavík' },
// ]

// // Country component
// const Country = ({ country: { name, city } }) => {
//   return (
//     <div>
//       <h1>{name}</h1>
//       <small>{city}</small>
//     </div>
//   )
// }

// // countries component
// const Countries = ({ countries }) => {
//   const countryList = countries.map((country) => (
//     <Country key={country.name} country={country} />
//   ))
//   return <div>{countryList}</div>
// }
// const App = () => (
//   <div className='container'>
//     <div>
//       <h1>Countries List</h1>
//       <Countries countries={countries} />
//     </div>
//   </div>
// )



// Exercise :

// const arr = [];

// for(let i =0 ; i<=31 ; i++){
//   arr.push(i);
// }

// const App=()=>{
//   const divs = arr.map((value , index)=>{
//     return (
//       <div key={index} style={
//         {
//           background : index%2==0 ? 'green' : 'yellow',
//           width: `${100%31}%`,
//           height: `40px`,
//            display: "flex",             
//           justifyContent: "center",    
//           alignItems: "center",   
          
          
//         }
//       }>{value}</div>
//     )
//   })

//   return(
//    <div style={{display:'flex'}}>
//     {divs}
//    </div>
//   )

// }


export default App

