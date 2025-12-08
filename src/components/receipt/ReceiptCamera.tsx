"use client";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/src/components/ui/button";
import { Camera } from "lucide-react";

export default function ReceiptCamera({
  onCapture,
}: {
  onCapture: (file: File) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    const setupCamera = async () => {
      const media = await navigator.mediaDevices.getUserMedia({ video: true });
      setStream(media);
      if (videoRef.current) videoRef.current.srcObject = media;
    };
    setupCamera();

    return () => stream?.getTracks().forEach((track) => track.stop());
  }, []);

  const handleCapture = () => {
    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current!.videoWidth;
    canvas.height = videoRef.current!.videoHeight;

    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(videoRef.current!, 0, 0);

    canvas.toBlob((blob) => {
      if (!blob) return;
      const file = new File([blob], `receipt_${Date.now()}.jpg`, {
        type: "image/jpeg",
      });
      onCapture(file);
    });
    stream?.getTracks().forEach((track) => track.stop());
  };

  useEffect(() => {
    return () => {
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, [stream]);
  return (
    <div className="space-y-4">
      <video ref={videoRef} autoPlay className="w-full rounded-lg bg-black" />

      <Button className="w-full" onClick={handleCapture}>
        <Camera className="w-4 h-4 mr-2" /> Capture
      </Button>
    </div>
  );
}
