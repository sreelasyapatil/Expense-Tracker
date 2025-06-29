import React from 'react'
import Bars from '../common/Bars'
import Pies from '../common/Pies'

function DWP({dates,amounts}) {
  return (
    <div>
      <Bars labels={dates} data={amounts} />
      <Pies labels={dates} data={amounts} />
    </div>
  )
}

export default DWP