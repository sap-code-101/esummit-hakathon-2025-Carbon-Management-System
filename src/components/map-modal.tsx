'use client';

import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';

// Dynamically import map to avoid SSR issues
const MapComponent = dynamic(() => import('./map-component'), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-muted animate-pulse rounded-lg" />
});

interface MapModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onLocationSelect: (lat: number, lng: number) => void;
  currentLocation?: { lat: number; lng: number };
}

export function MapModal({ open, onOpenChange, onLocationSelect, currentLocation }: MapModalProps) {
  const [selectedLocation, setSelectedLocation] = useState<{ lat: number; lng: number } | null>(null);

  const handleLocationSelect = (lat: number, lng: number) => {
    // Reverse geocoding would go here - for now we'll use coordinates
    setSelectedLocation({ lat, lng });
  };

  const handleConfirm = () => {
    if (selectedLocation) {
      onLocationSelect(selectedLocation.lat, selectedLocation.lng);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl w-[95vw] h-[80vh] p-0">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="h-full flex flex-col"
        >
          <DialogHeader className="p-6 pb-4">
            <DialogTitle className="text-xl font-semibold">Select Location</DialogTitle>
            <p className="text-muted-foreground">Click on the map to pin your location</p>
          </DialogHeader>

          <div className="flex-1 px-6">
            <MapComponent
              onLocationSelect={handleLocationSelect}
              initialLocation={currentLocation}
            />
          </div>

          <div className="p-6 pt-4 border-t">
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                {selectedLocation ? (
                  <span>Selected: {`${selectedLocation.lat} ,${selectedLocation.lng}`}</span>
                ) : (
                  <span>Click on the map to select a location</span>
                )}
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => onOpenChange(false)}>
                  Cancel
                </Button>
                <Button
                  onClick={handleConfirm}
                  disabled={!selectedLocation}
                  className="bg-emerald-600 hover:bg-emerald-700"
                >
                  Confirm Location
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}