import React from 'react'
import Bars from '../common/Bars'
import Pies from '../common/Pies'

function CWP({categories,amounts}) {
  return (
    <div>
        <Bars labels={categories} data={amounts} />
        <Pies labels={categories} data={amounts} />
    </div>
  )
}

export default CWP