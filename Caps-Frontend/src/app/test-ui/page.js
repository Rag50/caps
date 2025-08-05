import React from 'react'

const Page = () => {
  return (
    // Use flexbox to properly center the text vertically and horizontally
    <div className='flex items-center justify-center h-screen bg-black'>
      <style>
        {`
          .frost-text {
            /* Larger font size for better visibility of the effect */
            font-size: 15rem;
            font-family: "Anton", sans-serif;
            font-weight: 400;
            text-transform: uppercase;
            text-align: center;
            
            /* A subtle, cool-toned gradient for the frosty look */
            background: linear-gradient(180deg, #A6F3FF 5%, #E0FFFF 50%, #FFFFFF 95%);
            background-clip: text;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;

            /* Layered text-shadows to create a soft, icy glow */
            text-shadow: 
              0 0 10px rgba(173, 216, 230, 0.7),  /* Light blue inner glow */
              0 0 25px rgba(173, 216, 230, 0.5),  /* Softer, wider blue glow */
              0 0 50px rgba(224, 255, 255, 0.3);  /* Faint, very light blue outer halo */
          }
        `} 
      </style>
      <div className="frost-text">HELLO</div>
    </div>
  )
}

export default Page
