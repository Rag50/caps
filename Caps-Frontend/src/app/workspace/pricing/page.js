import Pricing from "../../../components/workspace/pricing";

export const metadata = {
  robots: {
    index: false,
    follow: false,
  },
};


const page = () => {
  return (
    <div className="items-center justify-center">
      <Pricing />
    </div>
  );
};

export default page;
