import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { localTelemetry } from '../../utils/telemetry';
import { eventBus } from '../../utils/eventBus';

/**
 * Privacy-safe client route tracker recording navigation metrics locally
 * and notifying telemetry listeners without sending external network calls.
 */
export const RouteTelemetryTracker: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    localTelemetry.recordRouteVisit(location.pathname);
    eventBus.emit('route:viewed', { path: location.pathname });
  }, [location.pathname]);

  return null;
};
