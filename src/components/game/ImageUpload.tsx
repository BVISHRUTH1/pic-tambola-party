import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { GameImage } from "@/pages/Index";
import { toast } from "sonner";

interface ImageUploadProps {
  images: GameImage[];
  onImagesChange: (images: GameImage[]) => void;
}

const ImageUpload = ({ images, onImagesChange }: ImageUploadProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newImages: GameImage[] = [];

    Array.from(files).forEach((file) => {
      if (images.length + newImages.length >= 50) {
        toast.warning("Maximum 50 images allowed");
        return;
      }

      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const imageUrl = event.target?.result as string;
          const desc = file.name.replace(/\.[^/.]+$/, ""); // Remove extension

          newImages.push({ imageUrl, desc });

          if (newImages.length === Array.from(files).filter(f => f.type.startsWith("image/")).length) {
            onImagesChange([...images, ...newImages]);
          }
        };
        reader.readAsDataURL(file);
      }
    });

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleRemove = (index: number) => {
    onImagesChange(images.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <Button
        onClick={() => fileInputRef.current?.click()}
        className="bg-gradient-to-r from-game-orange to-game-pink hover:from-game-pink hover:to-game-orange text-white font-bold shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
      >
        📁 Upload Images
      </Button>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={handleFileSelect}
      />

      {images.length > 0 && (
        <div className="bg-muted rounded-lg p-4">
          <div className="flex flex-wrap gap-2 max-h-64 overflow-y-auto">
            {images.map((img, index) => (
              <div
                key={index}
                className="relative group bg-white rounded-lg p-2 shadow-sm hover:shadow-md transition-shadow"
              >
                <img
                  src={img.imageUrl}
                  alt={img.desc}
                  className="w-20 h-20 object-cover rounded"
                />
                <button
                  onClick={() => handleRemove(index)}
                  className="absolute -top-2 -right-2 bg-destructive text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-3">
            {images.length} images uploaded
          </p>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
