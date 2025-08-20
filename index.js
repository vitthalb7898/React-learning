 const initialState = {
    firstName: 'vitthal',
    lastName: 'bhalot',
    country: 'india',
    title: 'hi',
  }
  const val = [
    'firstname',
    'value'
  ]
  const [name , value] = val;

  console.log({...initialState , [name]:value});