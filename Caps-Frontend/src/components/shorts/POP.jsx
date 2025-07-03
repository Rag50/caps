import React from 'react'
import Link from 'next/link';

const POP = ({promoRef}) => {
  return (
    <div ref={promoRef} className="mt-8">
            <div className="overflow-hidden text-white shadow-lg rounded-3xl">
              <Link href="/somerwhere">
                {/* Large screen image */}
                <img
                  src="https://capsaistore.blob.core.windows.net/capsaiassets/c2.png"
                  alt="Text to subtitle"
                  className="hidden w-full cursor-pointer sm:block"
                />

                {/* Small screen image */}
                <img
                  src="https://capsaistore.blob.core.windows.net/capsaiassets/c3.png"
                  alt="Text to subtitle"
                  className="block w-full cursor-pointer sm:hidden"
                />
              </Link>
            </div>
    </div>
  )
}

export default POP