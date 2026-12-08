import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import * as Location from 'expo-location';
import { Pedometer } from 'expo-sensors';
import { haversineDistance, localDate } from '../utils/calculations';

const MAX_ROUTE_POINTS = 3000;

export function useWorkout() {
  const [status, setStatus] = useState('ready');
  const [seconds, setSeconds] = useState(0);
  const [steps, setSteps] = useState(0);
  const [distance, setDistance] = useState(0);
  const [route, setRoute] = useState([]);
  const [gpsReady, setGpsReady] = useState(false);
  const [hasGPS, setHasGPS] = useState(false);
  const [stepSensor, setStepSensor] = useState(false);
  const [hasStepSensor, setHasStepSensor] = useState(false);
  const [starting, setStarting] = useState(false);
  const [date, setDate] = useState(localDate());
  const [error, setError] = useState(null);
  const resources = useRef({ gps: null, pedometer: null, timer: null });
  const tracking = useRef({
    active: false,
    elapsedMs: 0,
    startedAt: 0,
    distanceMeters: 0,
    steps: 0,
    route: [],
    lastPoint: null,
    segment: 0,
    generation: 0,
  });

  const stopResources = useCallback(() => {
    resources.current.gps?.remove();
    resources.current.pedometer?.remove();
    if (resources.current.timer) clearInterval(resources.current.timer);
    resources.current = { gps: null, pedometer: null, timer: null };
  }, []);

  const pause = useCallback(() => {
    const current = tracking.current;
    current.generation += 1;
    if (current.active) {
      current.elapsedMs += Date.now() - current.startedAt;
    }
    current.active = false;
    current.lastPoint = null;
    stopResources();
    setSeconds(Math.floor(current.elapsedMs / 1000));
    setStarting(false);
    setGpsReady(false);
    setStepSensor(false);
    setStatus((previous) => (previous === 'running' ? 'paused' : previous));
  }, [stopResources]);

  const reset = useCallback(() => {
    pause();
    tracking.current = {
      active: false,
      elapsedMs: 0,
      startedAt: 0,
      distanceMeters: 0,
      steps: 0,
      route: [],
      lastPoint: null,
      segment: 0,
      generation: tracking.current.generation + 1,
    };
    setStatus('ready');
    setSeconds(0);
    setSteps(0);
    setDistance(0);
    setRoute([]);
    setGpsReady(false);
    setHasGPS(false);
    setStepSensor(false);
    setHasStepSensor(false);
    setDate(localDate());
    setError(null);
  }, [pause]);

  const start = useCallback(async (type) => {
    const current = tracking.current;
    if (starting || current.active) return;
    setStarting(true);
    setError(null);
    if (status === 'ready') setDate(localDate());
    const generation = ++current.generation;
    const isCancelled = () => tracking.current.generation !== generation;
    let locationAllowed = false;
    let stepsAvailable = false;

    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      locationAllowed =
        permission.granted && (await Location.hasServicesEnabledAsync());
    } catch (_permissionError) {
      setError('Konum izni alınamadı. Manuel mesafe girebilirsin.');
    }
    if (isCancelled()) return;

    if (type !== 'cycle') {
      try {
        stepsAvailable = await Pedometer.isAvailableAsync();
      } catch (_sensorError) {
        stepsAvailable = false;
      }
    }
    if (isCancelled()) return;

    current.segment += 1;
    current.lastPoint = null;
    current.active = true;
    current.startedAt = Date.now();
    setStatus('running');
    setStarting(false);
    resources.current.timer = setInterval(() => {
      setSeconds(
        Math.floor(
          (current.elapsedMs + Date.now() - current.startedAt) / 1000,
        ),
      );
    }, 500);

    if (locationAllowed) {
      try {
        const subscription = await Location.watchPositionAsync(
          {
            accuracy: Location.Accuracy.High,
            distanceInterval: 5,
            timeInterval: 2000,
          },
          (location) => {
            if (!current.active || isCancelled()) return;
            const { coords } = location;
            if (coords.accuracy == null || coords.accuracy > 25) return;
            const point = {
              latitude: coords.latitude,
              longitude: coords.longitude,
              segment: current.segment,
              timestamp: location.timestamp,
            };
            const previous = current.lastPoint;
            if (previous) {
              const meters = haversineDistance(previous, point);
              const elapsedSeconds = (point.timestamp - previous.timestamp) / 1000;
              if (elapsedSeconds <= 0 || meters < 3) return;
              const speedLimit = type === 'cycle' ? 25 : type === 'run' ? 12 : 5;
              if (meters / elapsedSeconds > speedLimit) return;
              current.distanceMeters += meters;
              setDistance(current.distanceMeters / 1000);
            }
            current.lastPoint = point;
            current.route.push({
              latitude: point.latitude,
              longitude: point.longitude,
              segment: point.segment,
            });
            if (current.route.length > MAX_ROUTE_POINTS) {
              current.route = current.route.filter(
                (_, index, all) => index % 2 === 0 || index === all.length - 1,
              );
            }
            setRoute([...current.route]);
            setHasGPS(true);
          },
        );
        if (isCancelled() || !current.active) subscription.remove();
        else {
          resources.current.gps = subscription;
          setGpsReady(true);
        }
      } catch (_locationError) {
        setGpsReady(false);
        setError('GPS başlatılamadı. Aktiviteyi manuel mesafe ile tamamlayabilirsin.');
      }
    } else {
      setError('GPS kullanılamıyor. Aktiviteyi manuel mesafe ile tamamlayabilirsin.');
    }

    if (isCancelled() || !current.active) return;
    if (stepsAvailable) {
      try {
        const previousSteps = current.steps;
        const subscription = Pedometer.watchStepCount((result) => {
          if (!current.active || isCancelled()) return;
          current.steps = previousSteps + result.steps;
          setSteps(current.steps);
        });
        resources.current.pedometer = subscription;
        setStepSensor(true);
        setHasStepSensor(true);
      } catch (_sensorError) {
        setStepSensor(false);
        setError('Adım sensörü başlatılamadı. Aktivite sonunda adım ekleyebilirsin.');
      }
    } else if (type !== 'cycle') {
      setError('Bu cihazda adım sensörü kullanılamıyor. Manuel adım girebilirsin.');
    }
  }, [starting, status]);

  const finish = useCallback(() => {
    pause();
    setStatus('finished');
  }, [pause]);

  const manual = useCallback(() => {
    reset();
    setStatus('manual');
  }, [reset]);

  useEffect(() => {
    const listener = AppState.addEventListener('change', (state) => {
      if (state === 'background') pause();
    });
    return () => listener.remove();
  }, [pause]);

  useEffect(
    () => () => {
      tracking.current.active = false;
      tracking.current.generation += 1;
      stopResources();
    },
    [stopResources],
  );

  return {
    status,
    seconds,
    steps,
    distance,
    route,
    gpsReady,
    hasGPS,
    stepSensor,
    hasStepSensor,
    starting,
    date,
    error,
    start,
    pause,
    finish,
    reset,
    manual,
  };
}
