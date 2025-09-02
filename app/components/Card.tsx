import { ReactNode } from "react";
import Image from "next/image";

type CardProps = {
  //   children: ReactNode;
  className?: string;
};

export default function Card({ className = "" }: CardProps) {
  return (
    <div className={` shadow-md p-4 bg-white ${className}`}>
      <div className="flex items-center gap-2 w-[200] h-[50]">
        <Image
          src="/Rectangle 2.png"
          width={150}
          height={70}
          alt="Chair-image"
        />
        <div>
          <h2>
            MEN’S <br></br>COLLECTION
          </h2>
          <p>
            Lorem ipsum dolor sit amet,
            <br></br> consectetur adipiscing elit.<br></br> Sit mattis vehicula
            et justo, lorem
            <br></br> pulvinar ornare aliquam{" "}
          </p>
          <p className="pt-10">VIEW NOW</p>
          <hr className="w-20"></hr>
        </div>
      </div>
      {/* {children} */}
    </div>
  );
}
