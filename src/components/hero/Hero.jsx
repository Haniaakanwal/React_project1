import React from 'react'
import Img from '../../assets/bg.png'
import Top from './Top'
import Bottom from './Bottom'
import Side from './Side'

const Hero = () => {
  return (
    <div className='w-full h-[86vh] flex items-start flex-col relative py-0 px-[13%]'>
       <Top/>
      <Bottom/>
      <Side/>
        <img src={Img} className='absolute right-0 bottom-0 w-1/2' alt="" />
    </div>
  )
}

export default Hero