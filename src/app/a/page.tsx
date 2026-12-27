import IconSvg, { ICON } from "@/components/Icons";

function Loader() {
  return (
    <div className="relative min-h-screen">
      <IconSvg
        icon={ICON.loader}
        className="absolute top-1/2 left-1/2 z-30 -translate-x-1/2 animate-spin text-white"
      />
      <div className="fixed inset-0 z-20 bg-black/60"></div>
    </div>
  );
}

export default Loader;
