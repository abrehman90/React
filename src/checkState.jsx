import React from 'react'
import { useSelector, useDispatch } from 'react-redux'


function CheckState() {
    const count = useSelector((state) => state.counter.value)
    
  return (
    <div>
    <span>{count}: counter</span>
    </div>
  )
}

export default CheckState