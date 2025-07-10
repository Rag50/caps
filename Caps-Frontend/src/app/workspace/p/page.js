import MagicClips from "@/components/workspace/magicClips";

export const metadata = {
  robots: {
    index: false,
    follow: false,
  },
};


const page = () => {
  return (
    <div className="items-center justify-center">
      <MagicClips />
    </div>
  );
};

export default page;
