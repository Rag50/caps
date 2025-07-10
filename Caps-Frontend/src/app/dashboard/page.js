import AnalyticsDashboaerd from "../../components/analyticsDashboard/analytics";

export const metadata = {
  robots: {
    index: false,
    follow: false,
  },
};


const page = () => {
  return (
    <>
      <AnalyticsDashboaerd />
    </>
  );
};

export default page;