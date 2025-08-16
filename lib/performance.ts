// Performance optimization utilities

export interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  placeholder?: string;
  onLoad?: () => void;
}

// Image lazy loading with blur-up effect
export function createLazyImageLoader() {
  const imageCache = new Set<string>();
  
  return {
    preloadImage: (src: string): Promise<void> => {
      return new Promise((resolve, reject) => {
        if (imageCache.has(src)) {
          resolve();
          return;
        }
        
        const img = new Image();
        img.onload = () => {
          imageCache.add(src);
          resolve();
        };
        img.onerror = reject;
        img.src = src;
      });
    },
    
    preloadImages: (sources: string[]): Promise<void[]> => {
      return Promise.all(sources.map(src => {
        const loader = createLazyImageLoader();
        return loader.preloadImage(src);
      }));
    },
    
    isImageCached: (src: string): boolean => {
      return imageCache.has(src);
    }
  };
}

// Debounce function for performance
export function debounce<T extends (...args: any[]) => void>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

// Throttle function for performance
export function throttle<T extends (...args: any[]) => void>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), delay);
    }
  };
}

// Intersection Observer for lazy loading
export function createIntersectionObserver(
  callback: (entries: IntersectionObserverEntry[]) => void,
  options: IntersectionObserverInit = {}
): IntersectionObserver | null {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return null;
  }
  
  return new IntersectionObserver(callback, {
    rootMargin: '50px',
    threshold: 0.1,
    ...options,
  });
}

// Memory usage monitoring
export function getMemoryUsage(): number {
  if (typeof window !== 'undefined' && 'performance' in window && 'memory' in performance) {
    // @ts-ignore - Chrome specific API
    return performance.memory.usedJSHeapSize / 1024 / 1024; // MB
  }
  return 0;
}

// FPS monitoring
export function createFPSMonitor(callback: (fps: number) => void) {
  let lastTime = performance.now();
  let frameCount = 0;
  let isRunning = false;
  
  function tick() {
    if (!isRunning) return;
    
    frameCount++;
    const currentTime = performance.now();
    
    if (currentTime - lastTime >= 1000) {
      const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
      callback(fps);
      frameCount = 0;
      lastTime = currentTime;
    }
    
    requestAnimationFrame(tick);
  }
  
  return {
    start: () => {
      isRunning = true;
      lastTime = performance.now();
      frameCount = 0;
      tick();
    },
    stop: () => {
      isRunning = false;
    }
  };
}

// Resource preloader
export function preloadResources(resources: Array<{ type: 'image' | 'video' | 'audio', src: string }>) {
  return Promise.all(
    resources.map(resource => {
      return new Promise((resolve, reject) => {
        switch (resource.type) {
          case 'image': {
            const img = new Image();
            img.onload = resolve;
            img.onerror = reject;
            img.src = resource.src;
            break;
          }
          case 'video': {
            const video = document.createElement('video');
            video.onloadeddata = resolve;
            video.onerror = reject;
            video.src = resource.src;
            break;
          }
          case 'audio': {
            const audio = new Audio();
            audio.onloadeddata = resolve;
            audio.onerror = reject;
            audio.src = resource.src;
            break;
          }
          default:
            resolve(void 0);
        }
      });
    })
  );
}

// Critical resource hints
export function addResourceHints(resources: Array<{
  href: string;
  rel: 'preload' | 'prefetch' | 'preconnect';
  as?: string;
  type?: string;
}>) {
  if (typeof document === 'undefined') return;
  
  resources.forEach(resource => {
    const link = document.createElement('link');
    link.rel = resource.rel;
    link.href = resource.href;
    
    if (resource.as) link.setAttribute('as', resource.as);
    if (resource.type) link.type = resource.type;
    
    document.head.appendChild(link);
  });
}

// Service Worker registration
export async function registerServiceWorker(swPath: string = '/sw.js') {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    console.log('Service workers not supported');
    return null;
  }
  
  try {
    const registration = await navigator.serviceWorker.register(swPath);
    console.log('Service Worker registered successfully');
    return registration;
  } catch (error) {
    console.error('Service Worker registration failed:', error);
    return null;
  }
}

// Bundle analysis helper
export function analyzeBundleSize() {
  if (typeof window === 'undefined') return;
  
  const scripts = Array.from(document.scripts);
  const totalSize = scripts.reduce((acc, script) => {
    if (script.src) {
      // This would need to be implemented with actual size detection
      return acc + (script.textContent?.length || 0);
    }
    return acc;
  }, 0);
  
  console.log('Estimated bundle size:', totalSize, 'bytes');
}

// Performance metrics collection
export interface PerformanceMetrics {
  fcp: number; // First Contentful Paint
  lcp: number; // Largest Contentful Paint  
  fid: number; // First Input Delay
  cls: number; // Cumulative Layout Shift
  ttfb: number; // Time to First Byte
}

export function collectPerformanceMetrics(): Partial<PerformanceMetrics> {
  if (typeof window === 'undefined' || !window.performance) {
    return {};
  }
  
  const metrics: Partial<PerformanceMetrics> = {};
  
  // Navigation timing
  const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
  if (navigation) {
    metrics.ttfb = navigation.responseStart - navigation.requestStart;
  }
  
  // Paint timing
  const paintEntries = performance.getEntriesByType('paint');
  const fcp = paintEntries.find(entry => entry.name === 'first-contentful-paint');
  if (fcp) {
    metrics.fcp = fcp.startTime;
  }
  
  // Web Vitals (would need web-vitals library for full implementation)
  return metrics;
}

// Critical CSS extraction helper
export function extractCriticalCSS(): string[] {
  if (typeof document === 'undefined') return [];
  
  const criticalSelectors: string[] = [];
  const viewportHeight = window.innerHeight;
  
  // Find elements in viewport
  const elements = document.querySelectorAll('*');
  elements.forEach(element => {
    const rect = element.getBoundingClientRect();
    if (rect.top < viewportHeight && rect.bottom > 0) {
      const tagName = element.tagName.toLowerCase();
      const classes = Array.from(element.classList).map(cls => `.${cls}`);
      const id = element.id ? `#${element.id}` : '';
      
      criticalSelectors.push(tagName);
      if (id) criticalSelectors.push(id);
      criticalSelectors.push(...classes);
    }
  });
  
  return [...new Set(criticalSelectors)];
}

// Adaptive loading based on connection
export function getConnectionInfo() {
  if (typeof navigator === 'undefined' || !('connection' in navigator)) {
    return { effectiveType: '4g', downlink: 10 }; // Default values
  }
  
  // @ts-ignore - Experimental API
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  
  return {
    effectiveType: connection?.effectiveType || '4g',
    downlink: connection?.downlink || 10,
    saveData: connection?.saveData || false,
  };
}

// Resource loading strategy based on connection
export function getOptimalLoadingStrategy() {
  const connection = getConnectionInfo();
  
  if (connection.saveData || connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g') {
    return {
      imageQuality: 'low',
      videoPreload: 'none',
      animations: 'reduced',
      prefetch: false,
    };
  }
  
  if (connection.effectiveType === '3g') {
    return {
      imageQuality: 'medium',
      videoPreload: 'metadata',
      animations: 'normal',
      prefetch: 'critical',
    };
  }
  
  return {
    imageQuality: 'high',
    videoPreload: 'auto',
    animations: 'full',
    prefetch: true,
  };
}