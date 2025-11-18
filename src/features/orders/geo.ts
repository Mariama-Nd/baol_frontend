export function askGeolocation(): Promise<GeolocationPosition> {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) return reject(new Error("Geolocation non disponible."));
      navigator.geolocation.getCurrentPosition(resolve, reject, { enableHighAccuracy: true, timeout: 15000 });
    });
  }
  
  export function toGoogleMapsLink(lat: number, lng: number) {
    return `https://maps.google.com/?q=${lat},${lng}`;
  }
  