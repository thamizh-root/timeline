import React, { useEffect, useRef } from 'react';
// @ts-ignore - TimelineJS3 might not have types
import { Timeline as TLTimeline } from '@knight-lab/timelinejs';
import '@knight-lab/timelinejs/dist/css/timeline.css';

interface TimelineProps {
  data: any;
  options?: any;
}

const Timeline: React.FC<TimelineProps> = ({ data, options = {} }) => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const timelineInstance = useRef<any>(null);

  useEffect(() => {
    if (timelineRef.current && data) {
      // Clear previous instance if any
      if (timelineInstance.current) {
        // TimelineJS3 doesn't have a formal "destroy" method in some versions, 
        // but we can clear the innerHTML to be safe.
        timelineRef.current.innerHTML = '';
      }

      // Initialize Timeline
      // The constructor usually expects (element_id_or_element, data, options)
      try {
        timelineInstance.current = new TLTimeline(timelineRef.current, data, {
          width: '100%',
          height: '100%',
          ...options
        });
      } catch (error) {
        console.error("Failed to initialize TimelineJS3:", error);
      }
    }

    return () => {
      if (timelineRef.current) {
        timelineRef.current.innerHTML = '';
      }
    };
  }, [data, options]);

  return (
    <div className="w-full h-full">
      <div ref={timelineRef} className="w-full h-full" id="timeline-embed"></div>
    </div>
  );
};

export default Timeline;
