import Image from "next/image";
type IconsSvgProps = {
  icon: string;
  className?: string;
};

function IconSvg({ icon, className = "" }: IconsSvgProps) {
  return (
    <div>
      <Image
        height={12}
        width={12}
        src={icon}
        alt=""
        className={`${className} w-auto`}
      />
    </div>
  );
}

export default IconSvg;
