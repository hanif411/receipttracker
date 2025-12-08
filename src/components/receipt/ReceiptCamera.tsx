"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { Button } from "@/src/components/ui/button";
import { Camera, RefreshCcw } from "lucide-react";

export default function ReceiptCamera({
  onCapture,
}: {
  onCapture: (file: File) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null); 
  const [facingMode, setFacingMode] = useState<"user" | "environment">(
    "environment"
  );

  const stopCurrentStream = useCallback((currentStream: MediaStream | null) => {
    currentStream?.getTracks().forEach((track) => track.stop());
  }, []); 

  const setupCamera = useCallback(
    async (mode: "user" | "environment") => {
      stopCurrentStream((videoRef.current?.srcObject as MediaStream) || null);

      try {
        const constraints: MediaStreamConstraints = {
          video: {
            facingMode: mode,
            // Opsional: Batasi resolusi agar lebih cepat
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
        };

        const media = await navigator.mediaDevices.getUserMedia(constraints);
        setStream(media);

        if (videoRef.current) {
          videoRef.current.srcObject = media;
          videoRef.current.play();
        }
      } catch (error) {
        console.error("Error setting up camera:", error);
        setStream(null); 
      }
    },
    [stopCurrentStream]
  ); 

  useEffect(() => {
    setupCamera(facingMode);
  }, [facingMode, setupCamera]); 
  useEffect(() => {
    return () => {
      stopCurrentStream(stream);
    };
  }, [stopCurrentStream, stream]);
  const toggleFacingMode = () => {
    setFacingMode((prevMode) => (prevMode === "user" ? "environment" : "user")); 
  };

  const handleCapture = () => {
    if (!videoRef.current || !stream) return;

    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;

    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(videoRef.current, 0, 0);

    canvas.toBlob((blob) => {
      if (!blob) return;
      const file = new File([blob], `receipt_${Date.now()}.jpg`, {
        type: "image/jpeg",
      });
      onCapture(file);
    });

    stopCurrentStream(stream);
  };

  return (
    <div className="space-y-4">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        className="w-full rounded-lg bg-black"
      />
      <div className="flex gap-2">
        <Button className="flex-1" onClick={handleCapture} disabled={!stream}><Camera className="w-4 h-4 mr-2" /> Capture
        </Button>
        <Button variant="outline" onClick={toggleFacingMode} disabled={!stream}><RefreshCcw className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
