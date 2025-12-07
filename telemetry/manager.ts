// telemetry.ts
import { trace, context, setSpan, Span, Tracer } from '@opentelemetry/api';

class TelemetryManager {
  private tracer: Tracer;
  private currentFeatureSpan: Span | null = null;
  private currentScreenSpan: Span | null = null;

  constructor() {
    this.tracer = trace.getTracer('rn-app');
  }

  startFeatureSpan(name: string) {
    if (this.currentFeatureSpan) {
      this.currentFeatureSpan.end();
    }
    this.currentFeatureSpan = this.tracer.startSpan(`feature:${name}`);
  }

  endFeatureSpan() {
    this.currentFeatureSpan?.end();
    this.currentFeatureSpan = null;
  }

  startScreenSpan(name: string) {
    if (this.currentScreenSpan) {
      this.currentScreenSpan.end();
    }
    this.currentScreenSpan = this.tracer.startSpan(`screen:${name}`, undefined, 
      this.currentFeatureSpan 
        ? setSpan(context.active(), this.currentFeatureSpan) 
        : undefined
    );
  }

  endScreenSpan() {
    this.currentScreenSpan?.end();
    this.currentScreenSpan = null;
  }

  withCurrentScreen<T>(fn: (span: Span) => T) {
    if (!this.currentScreenSpan) return fn(null as any);
    return context.with(
      setSpan(context.active(), this.currentScreenSpan),
      () => fn(this.currentScreenSpan as Span)
    );
  }
}

export const telemetry = new TelemetryManager();