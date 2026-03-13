import { useState, useEffect, useMemo } from 'react';

export function useDeviceCapability() {
  const [deviceSpecs, setDeviceSpecs] = useState({
    isMobile: false,
    isLowEnd: false,
    saveData: false,
    slowNetwork: false,
  });

  // Calculate primarily on mount since these rarely change inside a session, 
  // but capture the window width effectively.
  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    const isLowEnd = navigator.hardwareConcurrency ? navigator.hardwareConcurrency <= 4 : false;
    const saveData = navigator.connection?.saveData || false;
    const slowNetwork = navigator.connection?.effectiveType 
      ? ['slow-2g', '2g', '3g'].includes(navigator.connection.effectiveType)
      : false;

    setDeviceSpecs({ isMobile, isLowEnd, saveData, slowNetwork });
    
    // Optional: listen to resize for purely mobile capability
    const handleResize = () => setDeviceSpecs(prev => ({ ...prev, isMobile: window.innerWidth < 768 }));
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return useMemo(() => {
    const { isMobile, isLowEnd, saveData, slowNetwork } = deviceSpecs;
    const functionallyLowEnd = isLowEnd || saveData || slowNetwork;
    
    return {
      isMobile,
      isLowEnd: functionallyLowEnd,
      canUse3D: !isMobile && !functionallyLowEnd,
      canUseParticles: !functionallyLowEnd && !saveData,
      canUseCanvas: !functionallyLowEnd,
    };
  }, [deviceSpecs]);
}
