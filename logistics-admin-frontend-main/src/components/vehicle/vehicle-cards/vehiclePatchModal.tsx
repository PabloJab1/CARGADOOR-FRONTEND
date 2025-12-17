import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cloudinaryService } from "@/services/cloudinary/cloudinary.service";
import { vehicleService } from "@/services/vehicle/vehicle.service";

interface VehiclePatchModalProps {
  open: boolean;
  onClose: () => void;
  vehicle: {
    uuid: string;
    name: string;
    description: string;
    thumbnail: string;
  };
  onPatched?: () => void;
}

export default function VehiclePatchModal({ open, onClose, vehicle, onPatched }: VehiclePatchModalProps) {
  const [form, setForm] = useState({
    name: vehicle.name,
    description: vehicle.description,
    thumbnail: vehicle.thumbnail,
  });
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      let thumbnailUrl = form.thumbnail;
      if (file) {
        thumbnailUrl = await cloudinaryService.uploadSingle(file, "vehicles");
      }
      await vehicleService.patchVehicle(vehicle.uuid, {
        name: form.name,
        description: form.description,
        thumbnail: thumbnailUrl,
      });
      if (onPatched) onPatched();
      onClose();
    } catch (e: any) {
      setError(e?.message || "Failed to update vehicle");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-lg w-full max-w-md p-6 relative">
        <button
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
          onClick={onClose}
          disabled={loading}
          aria-label="Close"
        >
          ×
        </button>
        <h2 className="text-xl font-semibold mb-4">Edit Vehicle</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block mb-1 font-medium">Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full rounded border px-3 py-2 bg-transparent dark:bg-zinc-800 border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Vehicle name"
              disabled={loading}
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              required
              className="w-full rounded border px-3 py-2 bg-transparent dark:bg-zinc-800 border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary min-h-20"
              placeholder="Vehicle description"
              disabled={loading}
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Thumbnail</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
              disabled={loading}
            />
            <div className="text-xs text-gray-400 mt-1">Leave blank to keep current image or paste a new URL below.</div>
            <input
              name="thumbnail"
              value={form.thumbnail}
              onChange={handleChange}
              className="w-full rounded border px-3 py-2 mt-2 bg-transparent dark:bg-zinc-800 border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Or paste image URL here"
              disabled={loading}
            />
          </div>
          {error && <div className="text-red-500 text-sm">{error}</div>}
          <Button type="submit" disabled={loading} className="mt-2">
            {loading ? "Saving..." : "Save Changes"}
          </Button>
        </form>
      </div>
    </div>
  );
}
