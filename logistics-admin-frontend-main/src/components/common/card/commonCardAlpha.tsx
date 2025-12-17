import {
  Card,
  CardDescription,
  CardFooter,
  CardTitle,
} from "@/components/ui/card";

interface CommonCardAlphaProps {
  name: string;
  description: string;
  thumbnail?: string;
  footerTitle?: string;
  footerDescription?: string;
  fallbackImage?: string;
}

const CommonCardAlpha = ({
  name,
  description,
  thumbnail,
  footerTitle,
  footerDescription,
  fallbackImage = "/fallback-image.png",
}: CommonCardAlphaProps) => {
  return (
    <div className="flex-1 min-w-[260px] max-w-[1fr] h-full">
      <Card className="flex flex-col h-full w-full shadow-md border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden transition-transform hover:scale-[1.02] bg-white dark:bg-zinc-900">
        <div className="w-full aspect-16/11 bg-muted dark:bg-zinc-800 flex items-center justify-center">
          <img
            src={thumbnail && thumbnail.trim() !== "" ? thumbnail : fallbackImage}
            alt={name}
            className="object-cover w-full h-full max-h-40 transition-opacity duration-200 rounded-none bg-muted dark:bg-zinc-800"
            onError={(e) => {
              const target = e.currentTarget;
              if (!target.src.endsWith(fallbackImage)) {
                target.src = fallbackImage;
              }
            }}
            loading="lazy"
          />
        </div>
        <div className="flex flex-col flex-1 justify-between p-4">
          <div>
            <CardTitle className="text-lg font-semibold mb-1 line-clamp-1 dark:text-white">{name}</CardTitle>
            <CardDescription className="line-clamp-3 min-h-10 text-sm text-gray-600 dark:text-gray-300">{description}</CardDescription>
          </div>
          <CardFooter className="flex-col items-start gap-1.5 text-xs mt-4 p-0">
            {footerTitle && <div className="line-clamp-1 flex gap-2 font-medium dark:text-gray-200">{footerTitle}</div>}
            {footerDescription && <div className="text-muted-foreground dark:text-gray-400">{footerDescription}</div>}
          </CardFooter>
        </div>
      </Card>
    </div>
  );
};

export default CommonCardAlpha;
