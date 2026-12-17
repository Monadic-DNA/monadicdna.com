import Image from 'next/image';
import step1 from '../../../../../public/images/guide/23andme/step-1.png';
import step2 from '../../../../../public/images/guide/23andme/step-2.png';
import step3 from '../../../../../public/images/guide/23andme/step-3.png';
import step4 from '../../../../../public/images/guide/23andme/step-4.png';
import step5 from '../../../../../public/images/guide/23andme/step-5.png';
import step6 from '../../../../../public/images/guide/23andme/step-6.png';
import step7 from '../../../../../public/images/guide/23andme/step-7.png';
import step8 from '../../../../../public/images/guide/23andme/step-8.png';
import { metadataFor } from '@/lib/site-metadata';

export const metadata = metadataFor('/guide/23andme');

export default function Download23andMePage() {
  const steps = [
    {
      image: step1,
      title: 'Sign in',
      text: 'First, go to the 23andMe website or app on your computer and log in to your account',
    },
    {
      image: step2,
      title: 'Find the download option',
      text: 'Click your profile image or name, usually in the top corner, then select "Browse Raw Data" in the menu that appears.',
    },
    {
      image: step3,
      title: 'Ask to download',
      text: 'On the "Browse Raw Data" page, click the "Download" button.',
    },
    {
      image: step4,
      title: 'Read the important stuff',
      text: 'Review the information shown about what you are downloading.',
    },
    {
      image: step5,
      title: 'Consent',
      text: 'Check the box confirming you understand and agree to proceed.',
    },
    {
      image: step6,
      title: 'Submit the request',
      text: 'Click the "Submit Request" button to begin data preparation.',
    },
    {
      image: step7,
      title: 'Wait for the email',
      text: '23andMe will email you when your data is ready. This might take a little while.',
    },
    {
      image: step8,
      title: 'Download from the email',
      text: 'Return to 23andMe and download your file from the raw data page.',
    },
  ];

  return (
    <div className="min-h-screen bg-white font-['Space_Grotesk',sans-serif] tracking-wide">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-16 pb-12 relative z-10">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-darkMain tracking-tight mb-4">
              DOWNLOAD YOUR 23ANDME DATA
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-[#4B5563] max-w-2xl mx-auto tracking-wide uppercase">
              Step-by-step guide to access your raw genetic data
            </p>
          </div>

          <div className="prose prose-lg max-w-none text-[#4B5563]">
            <h2 className="text-xl sm:text-2xl font-bold text-darkMain tracking-wider uppercase mb-6">
              Instructions
            </h2>

            {steps.map((step, index) => (
              <div key={index} className="mb-10">
                <h3 className="text-lg sm:text-xl font-semibold mb-2 text-[#af4a8c]">
                  Step {index + 1}: {step.title}
                </h3>
                <p className="mb-4">{step.text}</p>

                <div className="flex flex-col items-center">
                  <Image
                    src={step.image}
                    sizes="(max-width: 800px) 100vw, 800px"
                    alt={`Step ${index + 1} - ${step.title}`}
                    className="w-full max-w-[800px] rounded-t-lg border border-b-0 border-[#af4a8c]/10"
                  />
                  <div className="w-full max-w-[800px] bg-[#af4a8c]/5 py-2 px-4 text-center text-[#4B5563] text-sm italic rounded-b-lg border-t border-[#af4a8c]/10">
                    Step {index + 1}: {step.title}
                  </div>
                </div>
              </div>
            ))}

            <p className="text-[#4B5563] leading-relaxed mt-8 tracking-wide">
              If you received a ZIP archive, extract the text file and keep both copies secure.{' '}
              <a href="/23andme" className="underline">Explore traits with your 23andMe file</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
