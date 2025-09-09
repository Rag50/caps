import React from "react";
import VerifyEmail from "../../components/auth/reset-password/VerifyEmail";

export const metadata = {
  robots: {
    index: false,
    follow: false,
  },
};


const page = () => {
  return (
    <>
      <VerifyEmail />
    </>
  );
};

export default page;
