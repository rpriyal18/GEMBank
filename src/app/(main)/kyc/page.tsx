import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function KycPage() {
  return (
    <div className="w-full max-w-md space-y-6 rounded-lg bg-white p-8 shadow-lg dark:bg-gray-800">
      <div className="text-center">
        <Image
          src="/bank.svg"
          alt="GEMBank Logo"
          width={48}
          height={48}
          className="mx-auto mb-4"
        />
        <h1 className="text-3xl font-bold tracking-tighter">KYC Verification</h1>
        <p className="text-gray-500 dark:text-gray-400">
          Complete your KYC to access all features.
        </p>
      </div>
      <form className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="pan">PAN Number</label>
          <Input id="pan" placeholder="Enter your PAN number" required />
        </div>
        <div className="space-y-2">
          <label htmlFor="aadhaar">Aadhaar Number</label>
          <Input id="aadhaar" placeholder="Enter your Aadhaar number" required />
        </div>
        <Button type="submit" className="w-full">
          Submit for Verification
        </Button>
      </form>
    </div>
  );
}
