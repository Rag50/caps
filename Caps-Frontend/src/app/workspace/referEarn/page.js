import ReferAnsEarn from "../../../components/workspace/referAndEarn";

export const metadata = {
  robots: {
    index: false,
    follow: false,
  },
};


const page = () => {
  return (
    <div className="overflow-y-auto scrollbar-hidden">
      <ReferAnsEarn />
    </div>
  );
};

export default page;
