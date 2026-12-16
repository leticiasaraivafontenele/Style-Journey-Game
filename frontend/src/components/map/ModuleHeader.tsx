import { stickImage } from '../../assets';
import { bgImage } from '../../utils/styles';

export default function ModuleHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-center -ml-2 w-[102vw] h-15 [image-rendering:pixelated]" style={bgImage(stickImage)}>
      <h2 className="text-black font-start font-bold text-3xl">{title}</h2>
    </div>
  );
}
