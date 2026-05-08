import React, { useState } from 'react'
import { assets, dummyUserData, ownerMenuLinks } from '../../assets/assets'
import { useLocation, NavLink } from 'react-router-dom';

const Sidebar = () => {

  const user = dummyUserData;
  const location = useLocation()
  const [image, setImage] = useState('')

  const updateImage = async ()=>{
    user.image = URL.createObjectURL(image)
    setImage('')
  }

  return (
    <div className='w-60 min-h-screen bg-white border-r border-gray-200 flex flex-col pt-6 px-4'>
      {/* Profile Section */}
      <div className='flex flex-col items-center mb-8'>
        <div className='group relative'>
          <img 
            src={image ? URL.createObjectURL(image) : user?.image || "https://images.unsplash.com/photo-1633332755192-727a05c4013d/q=80&w=300"} 
            alt="profile" 
            className='w-24 h-24 rounded-full object-cover border-2 border-gray-300'
          />
          <label htmlFor="image" className='absolute bottom-0 right-0 bg-primary p-2 rounded-full cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity'>
            <img src={assets.edit_icon} alt="edit" className='w-4 h-4'/>
          </label>
          <input type="file" id='image' accept="image/*" hidden onChange={e=>setImage(e.target.files[0])}/>
        </div>

        {image && (
          <button 
            onClick={updateImage}
            className='mt-3 px-4 py-1.5 bg-green-500 text-white rounded text-sm flex items-center gap-2 hover:bg-green-600'
          >
            Save 
            <img src={assets.check_icon} alt="check" className='w-4 h-4'/>
          </button>
        )}

        <p className='mt-3 text-base font-bold text-gray-800'>{user?.name}</p>
        <p className='text-xs text-gray-500'>{user?.role}</p>
      </div>

      {/* Menu Links */}
      <nav className='flex-1 space-y-2'>
        {ownerMenuLinks.map((link, index) => {
          const isActive = location.pathname === link.path
          return (
            <NavLink
              key={index}
              to={link.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive 
                  ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-600' 
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <img 
                src={isActive ? link.coloredIcon : link.icon} 
                alt={link.name} 
                className='w-5 h-5'
              />
              <span className='text-sm font-medium'>{link.name}</span>
            </NavLink>
          )
        })}
      </nav>
    </div>
  )
}

export default Sidebar
