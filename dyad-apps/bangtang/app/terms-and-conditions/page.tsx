import React from "react";

export default function TermsAndConditionsPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-extrabold tracking-tight font-headline text-center">
          Terms & Conditions
        </h1>
        <p className="text-center text-muted-foreground mt-2">Last updated: October 26, 2023</p>

        <div className="prose prose-lg dark:prose-invert mt-8 mx-auto space-y-6">
          <p>
            Please read these terms and conditions carefully before using Our Service.
          </p>

          <h2 className="text-2xl font-bold">Interpretation and Definitions</h2>
          <p>
            The words of which the initial letter is capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.
          </p>

          <h2 className="text-2xl font-bold">Acknowledgment</h2>
          <p>
            These are the Terms and Conditions governing the use of this Service and the agreement that operates between You and the Company. These Terms and Conditions set out the rights and obligations of all users regarding the use of the Service.
          </p>
          <p>
            Your access to and use of the Service is conditioned on Your acceptance of and compliance with these Terms and Conditions. These Terms and Conditions apply to all visitors, users and others who access or use the Service.
          </p>

          <h2 className="text-2xl font-bold">User Accounts</h2>
          <p>
            When You create an account with Us, You must provide Us information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of Your account on Our Service.
          </p>

          <h2 className="text-2xl font-bold">Termination</h2>
          <p>
            We may terminate or suspend Your access immediately, without prior notice or liability, for any reason whatsoever, including without limitation if You breach these Terms and Conditions. Upon termination, Your right to use the Service will cease immediately.
          </p>

          <h2 className="text-2xl font-bold">Governing Law</h2>
          <p>
            The laws of the Country, excluding its conflicts of law rules, shall govern this Terms and Your use of the Service. Your use of the Application may also be subject to other local, state, national, or international laws.
          </p>

          <h2 className="text-2xl font-bold">Contact Us</h2>
          <p>
            If you have any questions about these Terms and Conditions, You can contact us by visiting the contact page on our website.
          </p>
        </div>
      </div>
    </div>
  );
}