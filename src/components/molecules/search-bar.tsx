import { ArrowLeft, ArrowRight, LockIcon, RotateCw, StarIcon } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage, Button } from '../atoms';

export function SearchBar() {
  return (
    <div className="w-full bg-white border-b dark:bg-[#35363A] dark:border-gray-700 py-1">
      <div className="flex items-center justify-between max-w-full">
        <div className="flex items-center mx-3">
          <div className="flex items-center">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Go back"
              className="hover:bg-gray-100 rounded-full transition-colors active:bg-gray-200"
            >
              <ArrowLeft />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Go forward"
              className="hover:bg-gray-100 rounded-full transition-colors active:bg-gray-200"
            >
              <ArrowRight />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Refresh page"
              className="hover:bg-gray-100 rounded-full transition-colors active:bg-gray-200"
            >
              <RotateCw />
            </Button>
          </div>
        </div>
        <div className="flex-1">
          <div className="flex items-center bg-gray-100 rounded-full border border-transparent hover:border-gray-300 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 transition-all">
            <div className="flex items-center gap-2 mx-3">
              <LockIcon className="h-3 w-3 text-gray-600" />
            </div>
            <input
              type="text"
              readOnly
              className="text-center flex-1 bg-transparent outline-none text-sm text-gray-800 placeholder-gray-500 h-7"
              placeholder="page.tsx > portfolio-stephen"
            />
            <Button
              variant="ghost"
              size="icon"
              aria-label="Bookmark page"
              className="h-6 w-6 hover:bg-gray-200 rounded-full transition-colors mx-3 active:bg-gray-300"
            >
              <StarIcon className="h-3 w-3 text-gray-600" />
            </Button>
          </div>
        </div>
        <div className="flex items-center gap-2 mx-3">
          <Avatar className="size-6">
            <AvatarImage
              src="https://ui-avatars.com/api/?name=Stephen+Do&background=111827&color=ffffff&size=64"
              alt="Stephen Do"
            />
            <AvatarFallback>HD</AvatarFallback>
          </Avatar>
          <div className="flex items-center" />
        </div>
      </div>
    </div>
  );
}
