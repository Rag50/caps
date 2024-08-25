import Link from "next/link";

export default function LoginFooter() {
  return (
    <>
      <hr className="my-[14px] px-10" />
      <p className="text-[14px] md:text-[16px] text-gray-500 dark:!text-[#9898A8] text-center">
        By continuing you have understood and agree to Caption Craft{" "}
        <span className="font-semibold">
          <Link className="text-black dark:!text-[#9898A8] underline" href="terms-and-conditions">
            Terms of Services
          </Link>{" "}
          and{" "}
          <Link className="text-black dark:!text-[#9898A8] underline" href="privacy-and-policy">
            Privacy
          </Link>
        </span>
      </p>
    </>
  );
}
