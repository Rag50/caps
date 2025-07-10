import React from "react";
import UpdatePassword from "../../components/auth/reset-password/UpdatePassword";

export const metadata = {
  robots: {
    index: false,
    follow: false,
  },
};


const page = () => {
  return (
    <>
      <UpdatePassword />
    </>
  );
};

export default page;
