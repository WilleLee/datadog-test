import Counter from "@/components/counter";
import Link from "next/link";
import { Suspense } from "react";

export default function HomePage() {
  return (
    <>
      <h1>home page</h1>
      <p>Welcome to the home page!</p>
      <Link href="/sub">Go to Sub Page</Link>
      <Suspense>
        <Counter />
      </Suspense>
    </>
  );
}
