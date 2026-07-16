import logoImg from "../assests/UAIP_LOGO.png";

export default function Logo({ size = 48, showText = true, textClass = "" }) {
  return (
    <div className="flex items-center gap-2.5">
      <img
        src={logoImg}
        alt="UAIP Logo"
        width={size}
        height={size}
        className="shrink-0 object-contain"
      />
      {showText && (
        <div className={textClass}>
          <div className="font-display font-extrabold text-lg leading-none tracking-tight">UAIP.AI</div>
          <div className="text-[9px] font-medium leading-tight opacity-80 mt-0.5">Universal API Intelligence</div>
        </div>
      )}
    </div>
  );
}
