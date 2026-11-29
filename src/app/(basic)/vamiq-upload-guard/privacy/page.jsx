import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Vamiq Upload Guard privacy",
  description:
    "Vamiq Upload Guard, a browser extension from ScotiTech Solutions Limited, does not collect, keep or send any data.",
  path: "/vamiq-upload-guard/privacy",
});

export default function UploadGuardPrivacyPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-16 font-lora text-black sm:px-6 lg:px-8">
      <div className="space-y-12 text-gray-800">
        <div>
          <h1 className="text-center font-karla text-4xl font-bold text-main-dark">
            Vamiq Upload Guard: privacy
          </h1>
          <p className="mt-4 text-center text-sm text-gray-500">Last Updated: 29 November 2026</p>
        </div>

        <div className="space-y-4 pl-1">
          <p className="leading-7">
            Vamiq Upload Guard is a browser extension from ScotiTech Solutions Limited. An
            organisation&apos;s IT team installs it on its computers, through Vamiq or other device
            management, to stop files being uploaded to websites the organisation lists.
          </p>
          <p className="leading-7">
            The extension does not collect, keep or send any personal data or any other data. It reads
            its settings (the list of websites, the message it shows, and whether pasted files are
            stopped) from the browser&apos;s managed storage, where only the organisation&apos;s device
            management can set them. It runs only on the listed websites, where it stops file uploads
            and shows the organisation&apos;s message. It does not read what you type, the pages you
            visit or your browsing history, and it makes no network connections.
          </p>
          <p className="leading-7">
            Questions:{" "}
            <a href="mailto:privacy@vamiq.app" className="underline underline-offset-2">
              privacy@vamiq.app
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
