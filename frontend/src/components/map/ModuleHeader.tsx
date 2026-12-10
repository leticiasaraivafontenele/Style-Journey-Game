import { stickImage } from '../../assets';
import { bgImage } from '../../utils/styles';

export default function ModuleHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-center w-full min-h-[70px] z-50" style={bgImage(stickImage)}>
      <h2 className="text-black font-start font-bold text-3xl">{title}</h2>
    </div>
  );
}
