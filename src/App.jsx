import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { VoteList } from './components/VoteList'
import { data } from './data'
import { Container, Typography } from '@mui/material'
import { VoteResult } from './components/VoteResult'

function App() {
  const [options, setOptions] = useState(data)

  
  return (
    <Container maxWidth="md" sx={{boxShadow:"0 0 15px gray", borderRadius:"5px"}}>
      <Typography variant='h6' sx={{padding:"1rem"}} align='center'>
        Hová menjünk osztálykirándulásra?
      </Typography>
      <VoteList options={options} setOptions={setOptions} />
      <VoteResult options={options}/>
    </Container>
  )
}

export default App
