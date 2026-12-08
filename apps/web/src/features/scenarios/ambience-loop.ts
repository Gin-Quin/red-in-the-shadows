// Superpose les deux extrémités dans le tampon décodé. Le moteur audio
// revient au début du fondu à l’échantillon près, même en arrière-plan.
export function joinAmbienceLoop(
  buffer: Pick<
    AudioBuffer,
    "length" | "duration" | "sampleRate" | "numberOfChannels" | "getChannelData"
  >,
) {
  const overlap = Math.min(
    Math.round(0.15 * buffer.sampleRate),
    Math.floor(buffer.length / 4),
  );
  if (overlap < 2) return buffer.duration;
  const end = buffer.length - overlap;
  for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
    const samples = buffer.getChannelData(channel);
    for (let i = 0; i < overlap; i++) {
      const angle = (i / (overlap - 1)) * (Math.PI / 2);
      samples[i] =
        samples[end + i]! * Math.cos(angle) + samples[i]! * Math.sin(angle);
    }
  }
  return end / buffer.sampleRate;
}

export function ambienceLoop(url: string) {
  const request = new AbortController();
  let context: AudioContext | undefined;
  let output: GainNode | undefined;
  let loading: Promise<AudioBuffer> | undefined;
  let source: AudioBufferSourceNode | undefined;
  let duration = 0,
    offset = 0,
    started = 0,
    volume = 1;

  async function load(ctx: AudioContext) {
    const response = await fetch(url, { signal: request.signal });
    if (!response.ok) throw Error();
    const buffer = await ctx.decodeAudioData(await response.arrayBuffer());
    duration = joinAmbienceLoop(buffer);
    return buffer;
  }
  function position() {
    return source && context
      ? (context.currentTime - started + offset) % duration
      : offset;
  }
  function pause() {
    if (!source) return;
    offset = position();
    source.stop();
    source.disconnect();
    source = undefined;
  }
  return {
    async play(signal: AbortSignal) {
      const ctx = (context ??= new AudioContext());
      if (!output) {
        output = ctx.createGain();
        output.gain.value = volume;
        output.connect(ctx.destination);
      }
      loading ??= load(ctx).catch((cause) => {
        loading = undefined;
        throw cause;
      });
      const [buffer] = await Promise.all([loading, ctx.resume()]);
      if (signal.aborted || request.signal.aborted) return;
      source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      source.loopEnd = duration;
      source.connect(output);
      started = ctx.currentTime;
      source.start(started, offset);
    },
    pause,
    progress: () => (duration ? position() / duration : 0),
    setVolume(value: number) {
      volume = value;
      if (output) output.gain.value = value;
    },
    dispose() {
      request.abort();
      pause();
      if (context) void context.close();
    },
  };
}
