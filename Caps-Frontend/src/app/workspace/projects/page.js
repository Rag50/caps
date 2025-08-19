import Project from "../../../components/workspace/project";
export const dynamic = 'force-dynamic';

export const metadata = {
  robots: {
    index: false,
    follow: false,
  },
};



const page = () => {
  return (
    <div className="bg-[#F7F7F7] h-full dark:bg-gray-700">
      <Project />
    </div>
  );
};

export default page;
