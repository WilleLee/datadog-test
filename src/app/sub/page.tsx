import Link from "next/link";

export default function SubPage() {
  return (
    <>
      <h1>sub page</h1>
      <p>Welcome to the sub page!</p>
      <Link href="/">Go to Home Page</Link>
    </>
  );
}
