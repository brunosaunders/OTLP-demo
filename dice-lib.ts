import { trace, type Span} from '@opentelemetry/api';

const tracer = trace.getTracer('dice-lib');

const logNumber = async (n: number) => {
  const tracer2 = trace.getTracer('dice-logger')
  return tracer2.startActiveSpan('logNumber', async (span: Span) => {
    console.log(`Rolled: ${n}`);
    span.addEvent('number-rolled', { value: n });

    await new Promise((resolve) => setTimeout(resolve, 800));
    span.addEvent('number-resolved');

    span.setAttribute('lastRolled', n);
    span.end();
  });
}

function rollOnce(i: number, min: number, max: number) {
  return tracer.startActiveSpan(`rollOnce:${i}`, async (span: Span) => {
    const result = Math.floor(Math.random() * (max - min + 1) + min);
    await logNumber(result);
    span.end();
    return result;
  });
}

export async function rollTheDice(rolls: number, min: number, max: number) {
  // Create a span. A span must be closed.
  return tracer.startActiveSpan('rollTheDice', async (parentSpan: Span) => {
    const result: number[] = [];
    for (let i = 0; i < rolls; i++) {
      result.push(await rollOnce(i, min, max));
    }
    // Be sure to end the span!
    parentSpan.end();
    return result;
  });
}