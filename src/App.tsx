import { BundleSteps } from "./components/builder/BundleSteps";
import { SystemReview } from "./components/review/SystemReview";

export default function App() {
  return (
    <main className="mx-auto max-w-7xl flex max-xl:flex-col flex-row gap-[29px] py-12 px-5 max-sm:py-5">
      <BundleSteps />
      <SystemReview />
    </main>
  );
}
