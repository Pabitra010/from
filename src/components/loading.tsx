import React from 'react'
import Image from 'next/image'
import LoadingIcon from '../../public/assets/Loading.gif'

const LoadingPage = () => {
  return (
    <div className="flex gap-2 items-center justify-center min-h-screen">
      <Image src={LoadingIcon} alt="Loading..." width={50} height={50} />
      <p className="mt-4 text-gray-500">Loading...</p>
    </div>
  )
}

export default LoadingPage