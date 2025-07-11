import React, { useState, useEffect } from "react";
import { GoogleMap, Marker, useLoadScript } from "@react-google-maps/api";

import "./MNGoogleMap.scss";
import { IonSpinner } from "@ionic/react";

interface MyMapProps {
  address: string;
}

const MyMap: React.FC<MyMapProps> = ({ address }) => {
  const [center, setCenter] = useState<{ lat: number; lng: number } | null>(
    null
  );

  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY || "",
  });

  useEffect(() => {
    if (isLoaded && address) {
      const geocodeAddress = async (address: string) => {
        const geocoder = new window.google.maps.Geocoder();
        geocoder.geocode({ address }, (results, status) => {
          if (status === "OK" && results && results[0].geometry.location) {
            const location = results[0].geometry.location;
            setCenter({ lat: location.lat(), lng: location.lng() });
          } else {
            // console.error(
            //   "Geocode was not successful for the following reason: " + status
            // );
          }
        });
      };

      geocodeAddress(address);
    }
  }, [isLoaded, address]);

  if (loadError) {
    return <div>Error loading maps</div>;
  }

  if (!isLoaded) {
    return (
      <div className="mn-google-loading">
        <IonSpinner />
      </div>
    );
  }

  return (
    <div>
      {center && (
        <GoogleMap
          mapContainerClassName="mn-google-map"
          center={center}
          zoom={18}
        >
          <Marker position={center} />
        </GoogleMap>
      )}
    </div>
  );
};

export default MyMap;
