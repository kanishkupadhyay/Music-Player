export interface IImageUploaderProps {
  selectedImage: string | null;
  hasError?: boolean;
  placeholder: string;
  onChange?: (file: File | null) => void;
}
