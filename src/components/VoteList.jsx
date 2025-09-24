import React from 'react'

import { Box, Typography } from '@mui/material'
import { VoteOption } from './VoteOption'


export const VoteList = ({ options, setOptions }) => {
    console.log(options)
    
    return (
        <Box display="flex" gap={2} flexWrap="wrap" justifyContent="center">
            {options.map(obj=><VoteOption key={obj.id} {...obj} setOptions={setOptions}  options={options}/>)}
        </Box>
    )
}


