
import ReferAnsEarn from "../../../components/workspace/referAndEarn";

export const metadata = {
  robots: {
    index: false,
    follow: false,
  },
};


const page = () => {
  return (
    <div className="items-center justify-center">
      <ReferAnsEarn />
    </div>
  );
};

export default page;
