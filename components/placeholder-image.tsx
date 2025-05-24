import Image from "next/image"
import { cn } from "@/lib/utils"

interface PlaceholderImageProps {
  src: string
  alt: string
  width?: number
  height?: number
  className?: string
}

export function PlaceholderImage({ src, alt, width = 400, height = 400, className }: PlaceholderImageProps) {
  return (
    <div className={cn("overflow-hidden rounded-md bg-gray-100", className)}>
      <Image
        src={src || "/placeholder.svg"}
        alt={alt}
        width={width}
        height={height}
        className="h-full w-full object-cover transition-all hover:scale-105"
      />
    </div>
  )
}
