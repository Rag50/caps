import Image from 'next/image'
import Link from 'next/link'
import Button from '../common/Button'
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';

const SubmittedComponent = () => {
    const router = useRouter();
    const { theme } = useTheme();
    return (
        <div className='flex flex-col items-center mt-8'>
            <Image src={require('./successfully-submitted.png')} alt="Submitted successfully" className='w-[90vw] max-w-md' />
            <p className='text-2xl font-semibold text-center px-5'>Response Summited Successfully</p>
            <div className='w-[90vw] max-w-[388px] px-5 py-8'>
                <Button
                    name={"Got it"}
                    onClick={() => { router.push('/projects') }}
                    wfull={true}
                    buttonColor={(theme === "dark") ? "bg-[#FFFFFF08] shadow-[inset_-2px_2px_20px_0px_#FFFFFFEB]" : "bg-black"}
                />
            </div>
            <div className="hidden sm:flex justify-center items-center place-items-end h-full mt-5 sm:mt-24 mb-5 gap-5 text-sm font-light">
                <Link
                    href={"/terms-and-conditions"}
                    className="hover:text-secondary duration-300"
                >
                    Terms & Conditions
                </Link>
                <div className="h-[6px] w-[6px] rounded-full bg-[#727272]"></div>
                <Link
                    href={"/privacy-and-policy"}
                    className="hover:text-secondary duration-300"
                >
                    Privacy Policy
                </Link>
            </div>
        </div>
    )
}

export default SubmittedComponent
