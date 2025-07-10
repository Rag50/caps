import ResetPassword from "../../components/auth/reset-password/ResetPassword";

export const metadata = {
  robots: {
    index: false,
    follow: false,
  },
};


export default function ForgotPasswordPage() {
  return (
    <>
      <ResetPassword />
    </>
  );
}
