import { CircleDot } from "lucide-react";
import Link from "next/link";

const Logo = () => {
  return (
    <Link href="/" className="flex items-center gap-2">
      <CircleDot className="size-8 rounded-full bg-primary p-1 text-white" />
      <span className="text-xl font-semibold uppercase text-primary">
        Record
      </span>
    </Link>
  );
};

export { Logo };
