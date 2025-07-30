import Link from "next/link";
import Header from "../common/privacy-and-terms/LegalHeader";

export default function Content() {
  return (
    <div className="px-5 py-5 lg:px-0 lg:mx-32">
      <Header title={"Privacy Policy"} />
      <br />
      <div className="flex flex-col gap-5  leading-[1.25rem] md:leading-normal">
        <p>Last updated: 10th July, 2024</p>

        <p>Welcome to CapsAi (“we,” “our,” or “us”). This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website <span className="underline">https://capsai.co</span> and use our services</p>

        <p>
          By using our site and services, you agree to the collection and use of information in accordance with this policy.
        </p>
        
        <h1 className="font-black ">1. Information We Collect</h1>
        <p>
          We may collect the following types of information:
        </p>

        <p>
              a. Personal Information <br />
              When you register for an account or contact us, we may collect: <br />
              • Full name <br />
              • Email address
        </p>

        <p>
          b. Usage Data <br />
          We collect information about your interactions with our site and services, including: <br />
          • IP address <br />
          • Browser type and version <br />
          • Pages visited and time spent <br />
          • Clicks and interactions <br />
          • Device identifiers
        </p>

        <p>
          c. Uploaded Content <br />
You may upload videos to use our captioning service. We may store and process these videos for transcription and editing purposes.
        </p>

        <h1 className="font-black">2. How We Use Your Information</h1>

        <p>We use the collected data to: <br />
            • Provide and operate our Services <br />
            • Improve, personalize, and expand our platform <br />
            • Monitor and analyze usage patterns <br />
            • Communicate with you regarding your account or updates <br />
            • Enforce our terms and prevent fraud <br />
            • Comply with legal obligations</p>

            <h1 className="font-black">3. Sharing Your Information</h1>
            <p>We do not sell your personal information. However, we may share it with: <br />
• Service Providers: Such as cloud hosting and analytics partners <br />
• Legal Authorities: When required by law, or to enforce our terms <br />
• Affiliates: If CapsAi is acquired or merged, your data may be transferred</p>

            <h1 className="font-black">4. Cookies and Tracking Technologies</h1>
            <p>We use cookies and similar tracking technologies to enhance user experience and analyze usage. You can control cookies through your browser settings.</p>
            
            <h1 className="font-black">5. Data Security</h1>
            <p>We implement appropriate security measures to protect your data. However, no system is completely secure. We encourage you to use strong passwords and notify us of any unauthorized activity.</p>

            <h1 className="font-black">6. User Rights</h1>
            <p>Depending on your location, you may have the right to: <br />
• Access, update, or delete your personal data <br />
• Object to or restrict data processing <br />
• Request data portability <br />
• Withdraw consent at any time <br />
To exercise these rights, contact us at <a href="mailto:ai.editor@capsai.co" className="font-black text-blue-500 underline">support@capsai.co</a></p>

            <h1 className="font-black">7. Data Retention</h1>
            <p>We retain your data only for as long as necessary to provide our services and fulfill legal obligations.</p>

            
            <h1 className="font-black">8. Third-Party Services and Links</h1>
            <p>Our site may include links to or content from third parties. We are not responsible for their privacy practices. Please review their policies separately.</p>

            
            <h1 className="font-black">9. Children's Privacy</h1>
            <p>Our service is not intended for individuals under the age of 13. We do not knowingly collect data from children.</p>

            
            <h1 className="font-black">10. International Data Transfers</h1>
            <p>If you are located outside India, please note that your data may be transferred to and processed in India or other jurisdictions. We take steps to ensure adequate data protection measures are in place.</p>

            
            <h1 className="font-black">11. GDPR Compliance (if applicable)</h1>
            <p>If you are an EU resident: <br />
• CapsAi acts as a data processor when handling user-uploaded videos. <br />
• You can request a Data Processing Agreement (DPA) by emailing <a href="mailto:ai.editor@capsai.co" className="font-black text-blue-500 underline">support@capsai.co</a> <br />
• For GDPR-related requests, contact us directly.</p>

            
            <h1 className="font-black">12. Changes to This Policy</h1>
            <p>We may update this Privacy Policy periodically. If we make significant changes, we will notify you by email or via the site. The new policy will be effective 7 days after posting.</p>

            
            <h1 className="font-black">13. Contact Us</h1>
            <p>For questions or concerns about this Privacy Policy, please email us at: <br /> 📧 <a href="mailto:ai.editor@capsai.co" className="font-black text-blue-500 underline">support@capsai.co</a></p>
      </div>
    </div>
  );
}
