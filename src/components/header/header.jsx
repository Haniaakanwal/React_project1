import Logo from '../../assets/logo.svg'

const Header = () => {
  return (
    
    <div className='nav h-20 w-full flex items-center justify-between  px-10 py-10 '>
        <div className="left flex gap-[40px] ">
             <img src={Logo} alt="logo" className='bg-black ' />
            <a href="#" >About Me</a>
            <a href="#">Profile</a>
            <a href="#">Services</a>
            <a href="#">Blog</a>
        </div>
           
        <div className="right">
            <a href="#" className='font-medium text-xl underline'>Book A Call</a>
        </div>
    </div>
  )
}

export default Header