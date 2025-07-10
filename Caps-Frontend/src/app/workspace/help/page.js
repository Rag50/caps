import FeedbackComponent from "../../../components/feedback/FeedbackComponent";

export const metadata = {
  robots: {
    index: false,
    follow: false,
  },
};


const page = () => {
  return (
    <div>
      <FeedbackComponent />
    </div>
  );
};

export default page;
