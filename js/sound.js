var RBSound = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: !0 });
  }, __copyProps = (to, from, except, desc) => {
    if (from && typeof from == "object" || typeof from == "function")
      for (let key of __getOwnPropNames(from))
        !__hasOwnProp.call(to, key) && key !== except && __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: !0 }), mod);

  // sound-entry.js
  var sound_entry_exports = {};
  __export(sound_entry_exports, {
    getAnalyser: () => getAnalyser,
    playSound: () => playSound,
    preloadSound: () => preloadSound,
    setSoundMuted: () => setSoundMuted,
    setSoundVolume: () => setSoundVolume,
    sounds: () => sounds
  });

  // rbsound.js
  var TAU = Math.PI * 2, clamp = (value, min, max) => Math.min(max, Math.max(min, value)), db = (value) => Math.pow(10, value / 20), random = (seed) => {
    let state = seed >>> 0 || 1;
    return () => {
      state = state + 1831565813 >>> 0;
      let t = state;
      return t = Math.imul(t ^ t >>> 15, t | 1), t ^= t + Math.imul(t ^ t >>> 7, t | 61), ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }, filterType = (type) => type === "highpass" || type === "bandpass" ? type : "lowpass", normalizeTune = (tune = {}) => ({
    pitch: clamp(tune.pitch ?? 0, -24, 24),
    tone: clamp(tune.tone ?? 0, -1, 1),
    length: clamp(tune.length ?? 1, 0.25, 4),
    space: clamp(tune.space ?? 0, -1, 1),
    punch: clamp(tune.punch ?? 0, -1, 1),
    volume: clamp(tune.volume ?? 0, -48, 12),
    variation: clamp(tune.variation ?? 0, 0, 1),
    reverb: tune.reverb ? {
      mix: clamp(tune.reverb.mix ?? 0.25, 0, 1),
      decay: clamp(tune.reverb.decay ?? 1.4, 0.1, 12),
      tone: clamp(tune.reverb.tone ?? 0, -1, 1)
    } : null,
    echo: tune.echo ? {
      time: clamp(tune.echo.time ?? 0.24, 0.01, 2),
      feedback: clamp(tune.echo.feedback ?? 0.35, 0, 0.95),
      mix: clamp(tune.echo.mix ?? 0.25, 0, 1),
      tone: clamp(tune.echo.tone ?? 0, -1, 1),
      pingPong: !!tune.echo.pingPong
    } : null,
    filter: tune.filter ? {
      type: filterType(tune.filter.type),
      cutoff: clamp(tune.filter.cutoff ?? 1e3, 20, 2e4),
      resonance: clamp(tune.filter.resonance ?? 0.4, 0, 1),
      sweep: clamp(tune.filter.sweep ?? 0, -1, 1)
    } : null,
    chorus: tune.chorus ? {
      mix: clamp(tune.chorus.mix ?? 0.5, 0, 1),
      rate: clamp(tune.chorus.rate ?? 0.9, 0.05, 8),
      depth: clamp(tune.chorus.depth ?? 0.5, 0, 1)
    } : null,
    lofi: tune.lofi ? {
      bits: clamp(Math.round(tune.lofi.bits ?? 5), 2, 16),
      rate: clamp(tune.lofi.rate ?? 6e3, 500, 48e3),
      mix: clamp(tune.lofi.mix ?? 0.7, 0, 1)
    } : null
  }), rampShape = (ramp, scaleTime, log) => {
    if (typeof ramp == "number") return () => ramp;
    if ("points" in ramp) {
      let points = ramp.points.map(([time, value]) => [time * scaleTime, value]);
      return (time) => {
        if (time <= points[0][0]) return points[0][1];
        for (let i = 1; i < points.length; i += 1) {
          let [t1, v1] = points[i];
          if (time <= t1) {
            let [t0, v0] = points[i - 1], y = t1 > t0 ? (time - t0) / (t1 - t0) : 1, s = y * y * (3 - 2 * y);
            return log && v0 > 0 && v1 > 0 ? v0 * Math.pow(v1 / v0, s) : v0 + (v1 - v0) * s;
          }
        }
        return points[points.length - 1][1];
      };
    }
    let delay = (ramp.delay ?? 0) * scaleTime, span = Math.max(1e-4, (ramp.time ?? 0.1) * scaleTime), curve = ramp.curve ?? 2;
    return (time) => {
      let y = clamp((time - delay) / span, 0, 1), e = curve >= 1 ? 1 - Math.pow(1 - y, curve) : Math.pow(y, 1 / curve);
      return log && ramp.from > 0 && ramp.to > 0 ? ramp.from * Math.pow(ramp.to / ramp.from, e) : ramp.from + (ramp.to - ramp.from) * e;
    };
  }, envelopeLength = (env, stretch) => ((env.attack ?? 2e-3) + (env.hold ?? 0) + (env.decay ?? 0.2) + ((env.sustain ?? 0) > 0 ? env.release ?? 0.1 : 0)) * stretch, envelopeShape = (env, stretch, decayScale = 1) => {
    let attack = Math.max(4e-4, (env.attack ?? 2e-3) * stretch), hold = (env.hold ?? 0) * stretch, decay = Math.max(2e-3, (env.decay ?? 0.2) * stretch * decayScale), sustain = clamp(env.sustain ?? 0, 0, 1), release = Math.max(2e-3, (env.release ?? 0.1) * stretch), k = env.curve ?? 5, rise = env.rise, fall = (y) => (Math.exp(-k * y) - Math.exp(-k)) / (1 - Math.exp(-k));
    return (time) => {
      if (time <= 0) return 0;
      if (time < attack) {
        let y = time / attack;
        return rise ? Math.pow(y, rise) : Math.sin(y * Math.PI / 2);
      }
      let t = time - attack;
      return t < hold ? 1 : (t -= hold, t < decay ? sustain + (1 - sustain) * fall(t / decay) : sustain <= 0 ? 0 : (t -= decay, t < release ? sustain * fall(t / release) : 0));
    };
  }, applyCurve = (param, shape, start, length, rate, map = (v) => v) => {
    let steps = clamp(Math.ceil(length * rate), 2, 4096), values = new Float32Array(steps);
    for (let i = 0; i < steps; i += 1) values[i] = map(shape(i / (steps - 1) * length));
    param.value = values[0], param.setValueCurveAtTime(values, start, length);
  }, noiseBuffer = (context, color, length, seed) => {
    let frames = Math.max(1, Math.ceil(length * context.sampleRate)), buffer = context.createBuffer(1, frames, context.sampleRate), data = buffer.getChannelData(0), next = random(seed), b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, brown = 0, density = 45 / context.sampleRate;
    for (let i = 0; i < frames; i += 1) {
      let white = next() * 2 - 1;
      color === "crackle" ? data[i] = next() < density ? white * (0.4 + next() * 0.6) : 0 : color === "pink" ? (b0 = 0.99886 * b0 + white * 0.0555179, b1 = 0.99332 * b1 + white * 0.0750759, b2 = 0.969 * b2 + white * 0.153852, b3 = 0.8665 * b3 + white * 0.3104856, b4 = 0.55 * b4 + white * 0.5329522, b5 = -0.7616 * b5 - white * 0.016898, data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11, b6 = white * 0.115926) : color === "brown" ? (brown = (brown + 0.02 * white) / 1.02, data[i] = brown * 3.5) : data[i] = white;
    }
    return buffer;
  }, impulses = /* @__PURE__ */ new Map(), impulse = (context, decay, predelay, damp, seed) => {
    let rate = context.sampleRate, key = `${rate}:${decay}:${predelay}:${damp}:${seed}`, known = impulses.get(key);
    if (known)
      return impulses.delete(key), impulses.set(key, known), known;
    let length = Math.ceil((decay * 1.15 + predelay) * rate), buffer = context.createBuffer(2, length, rate), taps = [71e-4, 0.0113, 0.0167, 0.0229, 0.0311, 0.0373];
    for (let channel = 0; channel < 2; channel += 1) {
      let data = buffer.getChannelData(channel), next = random(seed * 31 + channel * 977 + 17), low = 0, energy = 0;
      for (let i = 0; i < length; i += 1) {
        let time = i / rate - predelay;
        if (time < 0) continue;
        let cutoff = damp * Math.pow(0.18, time / decay) + 300, a = 1 - Math.exp(-TAU * cutoff / rate);
        low += a * (next() * 2 - 1 - low);
        let swell = Math.min(1, time / 4e-3), value = low * Math.exp(-6.9 * time / decay) * swell;
        data[i] = value, energy += value * value;
      }
      taps.forEach((tap, index) => {
        let at = Math.round((predelay + tap * (channel ? 1.13 : 1)) * rate);
        at < length && (data[at] += (0.5 - index * 0.06) * Math.sqrt(energy / length) * 3);
      });
      let total = 0;
      for (let i = 0; i < length; i += 1) total += data[i] * data[i];
      let scale = 1 / Math.sqrt(Math.max(total, 1e-12));
      for (let i = 0; i < length; i += 1) data[i] *= scale;
    }
    return impulses.set(key, buffer), impulses.size > 8 && impulses.delete(impulses.keys().next().value), buffer;
  }, shaper = (amount) => {
    let curve = new Float32Array(2048), drive = 1 + amount * 6, norm = Math.tanh(drive);
    for (let i = 0; i < curve.length; i += 1) {
      let x = i / (curve.length - 1) * 2 - 1;
      curve[i] = Math.tanh(x * drive) / norm;
    }
    return curve;
  }, filters = (layer) => layer.filter ? Array.isArray(layer.filter) ? layer.filter : [layer.filter] : [], decodePcm = (data) => {
    let bytes = atob(data), pcm = new Float32Array(bytes.length >> 1);
    for (let i = 0; i < pcm.length; i += 1) {
      let value = bytes.charCodeAt(i * 2) | bytes.charCodeAt(i * 2 + 1) << 8;
      pcm[i] = (value >= 32768 ? value - 65536 : value) / 32768;
    }
    return pcm;
  }, variantsOf = (recipe) => recipe.layers.reduce(
    (count, layer) => layer.type === "sample" ? Math.max(count, (layer.data ?? recipe.samples?.data ?? []).length) : count,
    1
  ), buildLayer = (context, layer, index, destination, recipe, tune, end, variant) => {
    let rate = context.sampleRate, stretch = tune.length, ratio = Math.pow(2, tune.pitch / 12), start = (layer.at ?? 0) * stretch, env = layer.env ?? { attack: 2e-3, decay: 0.2 }, sample = layer.type === "sample" ? layer : null, bank = sample?.data ? { rate: sample.rate ?? 48e3, data: sample.data } : sample ? recipe.samples : void 0, pcm = sample && bank?.data.length ? decodePcm(bank.data[(variant + (sample.offset ?? 0)) % bank.data.length]) : null, speed = sample ? ratio * Math.pow(2, (sample.pitch ?? 0) / 12) : ratio, natural = pcm && bank ? pcm.length / bank.rate / speed : 0, span = Math.min((pcm && !layer.env ? natural : envelopeLength(env, stretch)) + 0.01, end - start);
    if (span <= 0) return;
    let nyquist = rate / 2 - 100, gain = db(layer.gain ?? 0);
    layer.punch && (gain *= db(tune.punch * 6));
    let output = context.createGain();
    output.gain.value = gain;
    let tail = output;
    if (layer.tremolo) {
      let depth = clamp(layer.tremolo.depth, 0, 1), wobble = context.createGain();
      wobble.gain.value = 1 - depth / 2;
      let lfo = context.createOscillator();
      lfo.frequency.value = layer.tremolo.rate;
      let swing = context.createGain();
      swing.gain.value = depth / 2, lfo.connect(swing), swing.connect(wobble.gain), lfo.start(start), lfo.stop(start + span), output.connect(wobble), tail = wobble;
    }
    if (filters(layer).forEach((spec) => {
      let node = context.createBiquadFilter();
      node.type = spec.type, spec.gain !== void 0 && (node.gain.value = spec.gain);
      let freqShape2 = rampShape(spec.freq, stretch, !0);
      applyCurve(node.frequency, freqShape2, start, span, 400, (value) => clamp(value * ratio, 10, nyquist)), spec.q !== void 0 && applyCurve(node.Q, rampShape(spec.q, stretch, !1), start, span, 200), tail.connect(node), tail = node;
    }), layer.pan !== void 0) {
      let panner = context.createStereoPanner();
      applyCurve(panner.pan, rampShape(layer.pan, stretch, !1), start, span, 200, (value) => clamp(value, -1, 1)), tail.connect(panner), tail = panner;
    }
    tail.connect(destination);
    let seed = (recipe.seed ?? 1) * 7919 + index * 104729;
    if (layer.type === "sample") {
      if (!pcm || !bank) return;
      let buffer = context.createBuffer(1, pcm.length, bank.rate);
      buffer.copyToChannel(pcm, 0);
      let source = context.createBufferSource();
      if (source.buffer = buffer, source.playbackRate.value = speed, layer.env) {
        let amp = context.createGain();
        applyCurve(amp.gain, envelopeShape(env, stretch), start, span, 600), source.connect(amp), amp.connect(output);
      } else
        source.connect(output);
      source.start(start);
      return;
    }
    if (layer.type === "noise") {
      let source = context.createBufferSource();
      source.buffer = noiseBuffer(context, layer.color ?? "white", span + 0.05, seed);
      let amp = context.createGain();
      applyCurve(amp.gain, envelopeShape(env, stretch), start, span, 600), source.connect(amp), amp.connect(output), source.start(start), source.stop(start + span);
      return;
    }
    let freqShape = rampShape(layer.freq, stretch, !0), partials = layer.partials ? layer.partials.map(([partialRatio, partialGain, decay]) => [partialRatio, partialGain, decay ?? 1]) : [[1, 1, 1]], voices = Math.max(1, Math.round(layer.voices ?? 1)), spread = layer.detune ?? 0;
    partials.forEach(([partialRatio, partialGain, decayScale], partialIndex) => {
      let amp = context.createGain();
      applyCurve(amp.gain, envelopeShape(env, stretch, decayScale), start, span, 600, (value) => value * partialGain), amp.connect(output);
      for (let voice = 0; voice < voices; voice += 1) {
        let osc = context.createOscillator();
        if (layer.harmonics && !layer.partials) {
          let real = new Float32Array(layer.harmonics.length + 1), imag = new Float32Array(layer.harmonics.length + 1);
          layer.harmonics.forEach((value, harmonic) => {
            imag[harmonic + 1] = value;
          }), osc.setPeriodicWave(context.createPeriodicWave(real, imag));
        } else
          osc.type = layer.wave ?? "sine";
        let offset = voices > 1 ? (voice / (voices - 1) - 0.5) * 2 * spread : 0;
        if (applyCurve(osc.frequency, freqShape, start, span, 400, (value) => clamp(value * ratio * partialRatio, 1, nyquist)), osc.detune.value = offset, layer.vibrato) {
          let lfo = context.createOscillator(), depth = context.createGain();
          lfo.frequency.value = layer.vibrato.rate, depth.gain.value = layer.vibrato.depth, lfo.connect(depth), depth.connect(osc.detune), lfo.start(start), lfo.stop(start + span);
        }
        if (layer.fm && partialIndex === 0) {
          let fm = layer.fm, mod = context.createOscillator(), depth = context.createGain();
          applyCurve(mod.frequency, freqShape, start, span, 400, (value) => clamp(value * ratio * fm.ratio, 1, nyquist));
          let indexShape = rampShape(fm.index, stretch, !1);
          applyCurve(depth.gain, (time) => indexShape(time) * freqShape(time) * ratio * fm.ratio, start, span, 400), mod.connect(depth), depth.connect(osc.frequency), mod.start(start), mod.stop(start + span);
        }
        let target = amp;
        if (voices > 1) {
          let voiceGain = context.createGain();
          voiceGain.gain.value = 1 / Math.sqrt(voices);
          let pan = context.createStereoPanner();
          pan.pan.value = clamp((voice / (voices - 1) - 0.5) * 2 * (recipe.width ?? 0.6), -1, 1), voiceGain.connect(pan), pan.connect(amp), target = voiceGain;
        }
        osc.connect(target), osc.start(start), osc.stop(start + span);
      }
    });
  }, loudness = (channels, rate) => {
    let window2 = Math.max(1, Math.round(rate * 0.05)), best = 0, length = channels[0].length;
    for (let start = 0; start < length; start += Math.round(window2 / 2)) {
      let sum = 0, stop = Math.min(length, start + window2);
      for (let i = start; i < stop; i += 1)
        for (let data of channels) sum += data[i] * data[i];
      best = Math.max(best, sum / ((stop - start) * channels.length));
    }
    return Math.sqrt(best);
  }, finish = (buffer, recipe, tune) => {
    let rate = buffer.sampleRate, channels = Array.from({ length: buffer.numberOfChannels }, (_, index) => buffer.getChannelData(index));
    if (recipe.stutter) {
      let next = random((recipe.seed ?? 1) * 131 + 7), slice = Math.max(32, Math.round(recipe.stutter.slice * tune.length * rate)), copies = channels.map((data) => data.slice());
      for (let start = 0; start < copies[0].length; start += slice) {
        let roll = next(), repeat = roll < recipe.stutter.chance, gate = roll > 1 - recipe.stutter.chance * 0.35, from = repeat ? Math.max(0, start - slice) : start;
        channels.forEach((data, channel) => {
          for (let i = 0; i < slice && start + i < data.length; i += 1) {
            let edge = Math.min(1, i / 48, (slice - i) / 48);
            data[start + i] = gate ? 0 : copies[channel][from + i] * edge;
          }
        });
      }
    }
    if (recipe.crush) {
      let levels = Math.pow(2, Math.round(16 - recipe.crush * 12)), hold = Math.max(1, Math.round(1 + recipe.crush * 10));
      channels.forEach((data) => {
        let held = 0;
        for (let i = 0; i < data.length; i += 1)
          i % hold === 0 && (held = Math.round(data[i] * levels) / levels), data[i] = data[i] * (1 - recipe.crush) + held * recipe.crush;
      });
    }
    recipe.reverse && channels.forEach((data) => data.reverse());
    let floor = db(-70), first = channels[0].length;
    channels.forEach((data) => {
      for (let i = 0; i < first; i += 1)
        if (Math.abs(data[i]) > floor) {
          first = i;
          break;
        }
    });
    let lead = Math.max(0, first - Math.round(rate * 2e-3));
    lead > 0 && channels.forEach((data) => {
      data.copyWithin(0, lead), data.fill(0, data.length - lead);
    });
    let last = 0;
    channels.forEach((data) => {
      for (let i = data.length - 1; i > last; i -= 1)
        if (Math.abs(data[i]) > floor) {
          last = i;
          break;
        }
    });
    let length = Math.min(buffer.length, last + Math.round(rate * 0.02)), fadeOut = Math.min(Math.round(rate * 0.02), length), fadeIn = Math.round(rate * 6e-4), mean = 0;
    channels.forEach((data) => {
      for (let i = 0; i < length; i += 1) mean += data[i];
    }), mean /= length * channels.length;
    let level = loudness(channels, rate), target = db(recipe.loudness ?? -16), gain = level > 1e-6 ? target / level : 1, peak = 0;
    return channels.forEach((data) => {
      for (let i = 0; i < length; i += 1) peak = Math.max(peak, Math.abs(data[i] - mean));
    }), peak * gain > db(-1) && (gain = db(-1) / peak), gain *= db(tune.volume) * db(recipe.gain ?? 0), channels.forEach((data) => {
      for (let i = 0; i < data.length; i += 1) {
        if (i >= length) {
          data[i] = 0;
          continue;
        }
        let value = (data[i] - mean) * gain;
        i < fadeIn && (value *= Math.sin(i / fadeIn * Math.PI / 2));
        let remaining = length - i;
        remaining < fadeOut && (value *= 0.5 - 0.5 * Math.cos(remaining / fadeOut * Math.PI)), data[i] = Math.abs(value) > 0.999 ? Math.sign(value) * 0.999 : value;
      }
    }), { buffer, length };
  }, trimmed = (source, length) => {
    if (length >= source.length) return source;
    let buffer = new AudioBuffer({ length, numberOfChannels: source.numberOfChannels, sampleRate: source.sampleRate });
    for (let channel = 0; channel < source.numberOfChannels; channel += 1)
      buffer.copyToChannel(source.getChannelData(channel).subarray(0, length), channel);
    return buffer;
  }, channelsOf = (buffer) => Array.from({ length: buffer.numberOfChannels }, (_, index) => buffer.getChannelData(index)), peakOf = (channels) => {
    let peak = 0;
    return channels.forEach((data) => {
      for (let i = 0; i < data.length; i += 1) peak = Math.max(peak, Math.abs(data[i]));
    }), peak;
  }, balance = (mix) => [Math.cos(mix * Math.PI / 2), Math.sin(mix * Math.PI / 2)], predelayOf = (decay) => clamp(4e-3 + decay * 6e-3, 4e-3, 0.03), addEcho = (context, input, echo) => {
    let [dryLevel, wetLevel] = balance(echo.mix), output = context.createGain(), dry = context.createGain();
    dry.gain.value = dryLevel, input.connect(dry), dry.connect(output);
    let wet = context.createGain();
    wet.gain.value = wetLevel, wet.connect(output);
    let send = context.createGain();
    echo.pingPong && (send.channelCount = 1, send.channelCountMode = "explicit"), input.connect(send);
    let nyquist = context.sampleRate / 2 - 200, taps = (echo.pingPong ? [-0.7, 0.7] : [0]).map((side) => {
      let delay = context.createDelay(2.5);
      delay.delayTime.value = echo.time;
      let damp = context.createBiquadFilter();
      damp.type = "lowpass", damp.frequency.value = Math.min(nyquist, 4200 * Math.pow(2, echo.tone * 1.6)), damp.Q.value = 0.5;
      let thin = context.createBiquadFilter();
      thin.type = "highpass", thin.frequency.value = 140, thin.Q.value = 0.5;
      let pan = context.createStereoPanner();
      return pan.pan.value = side, delay.connect(damp), damp.connect(thin), thin.connect(pan), pan.connect(wet), { delay, thin };
    });
    return taps.forEach((tap, index) => {
      let feedback = context.createGain();
      feedback.gain.value = echo.feedback, tap.thin.connect(feedback), feedback.connect(taps[(index + 1) % taps.length].delay);
    }), send.connect(taps[0].delay), output;
  }, addReverb = (context, input, reverb, seed) => {
    let [dryLevel, wetLevel] = balance(reverb.mix), output = context.createGain(), dry = context.createGain();
    dry.gain.value = dryLevel, input.connect(dry), dry.connect(output);
    let thin = context.createBiquadFilter();
    thin.type = "highpass", thin.frequency.value = 160, thin.Q.value = 0.5;
    let convolver = context.createConvolver();
    convolver.normalize = !1;
    let damp = Math.min(context.sampleRate / 2 - 500, 6500 * Math.pow(2, reverb.tone * 1.4));
    convolver.buffer = impulse(context, reverb.decay, predelayOf(reverb.decay), damp, seed + 101);
    let wet = context.createGain();
    return wet.gain.value = wetLevel, input.connect(thin), thin.connect(convolver), convolver.connect(wet), wet.connect(output), output;
  }, addFilter = (context, input, filter, span) => {
    let node = context.createBiquadFilter(), nyquist = context.sampleRate / 2 - 200, from = clamp(filter.cutoff, 20, nyquist);
    if (node.type = filter.type, node.Q.value = 0.5 * Math.pow(16, filter.resonance), node.frequency.setValueAtTime(from, 0), filter.sweep !== 0) {
      let to = clamp(filter.cutoff * Math.pow(2, filter.sweep * 4), 20, nyquist);
      node.frequency.exponentialRampToValueAtTime(to, Math.max(0.05, span));
    }
    return input.connect(node), node;
  }, sine = (context, phase) => context.createPeriodicWave(new Float32Array([0, Math.sin(phase)]), new Float32Array([0, Math.cos(phase)])), addChorus = (context, input, chorus) => {
    let [dryLevel, wetLevel] = balance(chorus.mix), output = context.createGain(), dry = context.createGain();
    dry.gain.value = dryLevel, input.connect(dry), dry.connect(output);
    let wet = context.createGain();
    return wet.gain.value = wetLevel, wet.connect(output), [-0.75, 0.75].forEach((side, index) => {
      let delay = context.createDelay(0.1);
      delay.delayTime.value = 0.014 + index * 5e-3;
      let lfo = context.createOscillator();
      lfo.setPeriodicWave(sine(context, index * Math.PI / 2)), lfo.frequency.value = chorus.rate * (1 + index * 0.13);
      let depth = context.createGain();
      depth.gain.value = 3e-4 + chorus.depth * 27e-4, lfo.connect(depth), depth.connect(delay.delayTime), lfo.start();
      let pan = context.createStereoPanner();
      pan.pan.value = side, input.connect(delay), delay.connect(pan), pan.connect(wet);
    }), output;
  }, crunch = (source, lofi) => {
    let rate = source.sampleRate, hold = Math.max(1, rate / lofi.rate), steps = Math.pow(2, lofi.bits - 1), squash = Math.log(256), smooth = 1 - Math.exp(-TAU * Math.min(rate * 0.45, lofi.rate * 0.45) / rate), [dryLevel, wetLevel] = balance(lofi.mix), buffer = new AudioBuffer({
      length: source.length,
      numberOfChannels: source.numberOfChannels,
      sampleRate: rate
    });
    for (let channel = 0; channel < source.numberOfChannels; channel += 1) {
      let input = source.getChannelData(channel), output = buffer.getChannelData(channel), held = 0, phase = hold, low = 0;
      for (let i = 0; i < input.length; i += 1) {
        if (phase += 1, phase >= hold) {
          phase -= hold;
          let level = Math.round(Math.log(1 + 255 * Math.abs(input[i])) / squash * steps) / steps;
          held = Math.sign(input[i]) * (Math.pow(256, level) - 1) / 255;
        }
        low += smooth * (held - low), output[i] = input[i] * dryLevel + low * wetLevel;
      }
    }
    return buffer;
  }, settle = (buffer, reference) => {
    let rate = buffer.sampleRate, channels = channelsOf(buffer), source = channelsOf(reference), level = loudness(channels, rate), gain = level > 1e-9 ? loudness(source, rate) / level : 1, ceiling = Math.max(peakOf(source), db(-1)), peak = peakOf(channels);
    peak * gain > ceiling && (gain = ceiling / peak);
    let floor = db(-70), last = 0;
    channels.forEach((data) => {
      for (let i = data.length - 1; i > last; i -= 1)
        if (Math.abs(data[i] * gain) > floor) {
          last = i;
          break;
        }
    });
    let length = Math.min(buffer.length, last + Math.round(rate * 0.02)), fade = Math.min(Math.round(rate * 0.02), length);
    return channels.forEach((data) => {
      for (let i = 0; i < length; i += 1) {
        let value = data[i] * gain, remaining = length - i;
        remaining < fade && (value *= 0.5 - 0.5 * Math.cos(remaining / fade * Math.PI)), data[i] = Math.abs(value) > 0.999 ? Math.sign(value) * 0.999 : value;
      }
    }), trimmed(buffer, length);
  }, applyEffects = async (dry, settings, seed) => {
    let echo = settings.echo && settings.echo.mix > 0 ? settings.echo : null, reverb = settings.reverb && settings.reverb.mix > 0 ? settings.reverb : null, chorus = settings.chorus && settings.chorus.mix > 0 ? settings.chorus : null, lofi = settings.lofi && settings.lofi.mix > 0 ? settings.lofi : null, filter = settings.filter;
    if (!echo && !reverb && !chorus && !lofi && !filter) return dry;
    let rate = dry.sampleRate, echoTail = echo ? echo.time * (1 + Math.log(1e-3) / Math.log(Math.max(0.05, echo.feedback))) : 0, reverbTail = reverb ? reverb.decay * 1.15 + predelayOf(reverb.decay) : 0, total = dry.duration + Math.min(12, echoTail) + reverbTail + (chorus ? 0.03 : 0) + 0.05, context = new OfflineAudioContext(dry.numberOfChannels, Math.ceil(total * rate), rate), source = context.createBufferSource();
    source.buffer = lofi ? crunch(dry, lofi) : dry;
    let chain = source;
    return filter && (chain = addFilter(context, chain, filter, dry.duration)), chorus && (chain = addChorus(context, chain, chorus)), echo && (chain = addEcho(context, chain, echo)), reverb && (chain = addReverb(context, chain, reverb, seed)), chain.connect(context.destination), source.start(), settle(await context.startRendering(), dry);
  };
  async function renderSound(recipe, tune = {}, options = {}) {
    let t = normalizeTune(tune), rate = options.sampleRate ?? 48e3, channelCount = options.channels ?? 2, reverb = recipe.reverb, spaceMix = reverb ? clamp(reverb.mix * (t.space < 0 ? 1 + t.space : 1 + t.space * 1.6), 0, 0.9) : 0, spaceDecay = reverb ? reverb.decay * (1 + Math.max(0, t.space) * 0.8) : 0, echoTail = recipe.echo ? recipe.echo.time * Math.log(1e-3) / Math.log(Math.max(0.05, recipe.echo.feedback)) : 0, body = recipe.duration * t.length, end = body + (spaceMix > 0 ? spaceDecay * 1.1 + (reverb?.predelay ?? 0) : 0) + echoTail + 0.05, context = new OfflineAudioContext(channelCount, Math.ceil(end * rate), rate), bus = context.createGain(), variant = Math.max(0, Math.floor(options.variant ?? 0));
    recipe.layers.forEach((layer, index) => buildLayer(context, layer, index, bus, recipe, t, body, variant));
    let highpass = context.createBiquadFilter();
    highpass.type = "highpass", highpass.frequency.value = recipe.highpass ?? 24, highpass.Q.value = 0.6;
    let lowpass = context.createBiquadFilter();
    lowpass.type = "lowpass", lowpass.frequency.value = clamp((recipe.lowpass ?? 16e3) * (1 + t.tone * 0.35), 400, rate / 2 - 200), lowpass.Q.value = 0.5;
    let low = context.createBiquadFilter();
    low.type = "lowshelf", low.frequency.value = 280, low.gain.value = -t.tone * 4;
    let high = context.createBiquadFilter();
    high.type = "highshelf", high.frequency.value = 3600, high.gain.value = t.tone * 7, bus.connect(highpass), highpass.connect(low), low.connect(high), high.connect(lowpass);
    let chain = lowpass, drive = clamp((recipe.drive ?? 0) + Math.max(0, t.punch) * 0.25, 0, 1);
    if (drive > 0) {
      let headroom = context.createGain();
      headroom.gain.value = 0.5;
      let shape = context.createWaveShaper();
      shape.curve = shaper(drive), shape.oversample = "4x", chain.connect(headroom), headroom.connect(shape), chain = shape;
    }
    let mix = context.createGain();
    if (chain.connect(mix), reverb && spaceMix > 0) {
      let convolver = context.createConvolver();
      convolver.normalize = !1, convolver.buffer = impulse(context, spaceDecay, reverb.predelay ?? 0.01, reverb.damp ?? 6500, recipe.seed ?? 1);
      let wet = context.createGain();
      if (wet.gain.value = spaceMix * 2.2, reverb.lowcut) {
        let lowcut = context.createBiquadFilter();
        lowcut.type = "highpass", lowcut.frequency.value = reverb.lowcut, lowcut.Q.value = 0.5, chain.connect(lowcut), lowcut.connect(convolver);
      } else
        chain.connect(convolver);
      convolver.connect(wet), wet.connect(mix);
    }
    if (recipe.echo) {
      let delay = context.createDelay(4);
      delay.delayTime.value = recipe.echo.time * t.length;
      let feedback = context.createGain();
      feedback.gain.value = clamp(recipe.echo.feedback, 0, 0.92);
      let damp = context.createBiquadFilter();
      damp.type = "lowpass", damp.frequency.value = recipe.echo.damp ?? 4200;
      let wet = context.createGain();
      wet.gain.value = recipe.echo.mix, chain.connect(delay), delay.connect(damp), damp.connect(feedback), feedback.connect(delay), damp.connect(wet), wet.connect(mix);
    }
    mix.connect(context.destination);
    let rendered = await context.startRendering(), { buffer, length } = finish(rendered, recipe, t);
    return applyEffects(trimmed(buffer, length), t, recipe.seed ?? 1);
  }
  var sharedContext = null, sharedAnalyser = null, analyserFor = (context) => (sharedAnalyser || (sharedAnalyser = context.createAnalyser(), sharedAnalyser.fftSize = 512, sharedAnalyser.connect(context.destination)), sharedAnalyser), getAnalyser = () => sharedAnalyser, masterVolume = 1, muted = !1, cache = /* @__PURE__ */ new Map(), ids = /* @__PURE__ */ new WeakMap(), lastVariant = /* @__PURE__ */ new WeakMap(), nextId = 1, recipeId = (recipe) => {
    let id = ids.get(recipe);
    return id || (id = nextId, nextId += 1, ids.set(recipe, id)), id;
  }, audio = () => {
    if (!sharedContext) {
      let Context = window.AudioContext || window.webkitAudioContext;
      sharedContext = new Context({ latencyHint: "interactive" });
    }
    return sharedContext;
  }, pickVariant = (recipe) => {
    let count = variantsOf(recipe);
    if (count < 2) return 0;
    let last = lastVariant.get(recipe) ?? -1, next = Math.floor(Math.random() * (last < 0 ? count : count - 1));
    return last >= 0 && next >= last && (next += 1), lastVariant.set(recipe, next), next;
  }, bufferFor = (recipe, tune, rate, variant = 0) => {
    let shape = {
      pitch: tune.pitch,
      tone: tune.tone,
      length: tune.length,
      space: tune.space,
      punch: tune.punch,
      reverb: tune.reverb,
      echo: tune.echo,
      filter: tune.filter,
      chorus: tune.chorus,
      lofi: tune.lofi
    }, key = `${recipeId(recipe)}:${rate}:${variant}:${JSON.stringify(shape)}`, pending = cache.get(key);
    return pending || (pending = renderSound(recipe, shape, { sampleRate: rate, variant }), cache.set(key, pending), cache.size > 96 && cache.delete(cache.keys().next().value)), pending;
  };
  function setSoundVolume(value) {
    masterVolume = clamp(value, 0, 1);
  }
  function setSoundMuted(value) {
    muted = value;
  }
  function preloadSound(recipe, tune = {}) {
    if (!(typeof window > "u"))
      for (let variant = 0; variant < variantsOf(recipe); variant += 1)
        bufferFor(recipe, tune, audio().sampleRate, variant).catch(() => {
        });
  }
  async function playSound(recipe, tune = {}) {
    if (typeof window > "u" || muted || masterVolume <= 0) return;
    let context = audio();
    context.state === "suspended" && await context.resume();
    let buffer = await bufferFor(recipe, tune, context.sampleRate, pickVariant(recipe)), source = context.createBufferSource();
    source.buffer = buffer;
    let variation = clamp(tune.variation ?? 0, 0, 1);
    variation > 0 && (source.detune.value = (Math.random() * 2 - 1) * variation * 80);
    let gain = context.createGain();
    gain.gain.value = masterVolume * db(clamp(tune.volume ?? 0, -48, 12)), source.connect(gain), gain.connect(analyserFor(context)), source.start(), await new Promise((resolve) => {
      source.onended = () => resolve();
    });
  }

  // ../../ext/rb/src/sounds/js/tink.js
  var tink = {
    duration: 0.08,
    seed: 18,
    loudness: -22,
    lowpass: 8500,
    reverb: { mix: 0.08, decay: 0.25, predelay: 0.01, damp: 7e3 },
    layers: [
      {
        type: "tone",
        freq: 1760,
        partials: [
          [1, 1, 1],
          [2.32, 0.14, 0.45],
          [4.25, 0.04, 0.25]
        ],
        env: { attack: 12e-4, decay: 0.045, curve: 6 }
      },
      {
        type: "noise",
        color: "pink",
        at: 0,
        gain: -26,
        punch: !0,
        filter: [
          { type: "bandpass", freq: 3e3, q: 1.2 },
          { type: "lowpass", freq: 7800, q: 0.5 }
        ],
        env: { attack: 6e-4, decay: 2e-3, curve: 6 }
      }
    ]
  }, tink_default = tink;

  // ../../ext/rb/src/sounds/js/swish.js
  var swish = {
    duration: 0.24,
    seed: 61,
    loudness: -19,
    lowpass: 6e3,
    highpass: 180,
    reverb: { mix: 0.08, decay: 0.3, predelay: 0.01, damp: 5e3 },
    layers: [
      {
        type: "noise",
        color: "pink",
        pan: { from: -0.4, to: 0.4, time: 0.22 },
        filter: { type: "bandpass", freq: { from: 650, to: 1700, time: 0.2, curve: 2 }, q: 0.9 },
        env: { attack: 0.07, rise: 1.6, decay: 0.15, curve: 4 }
      }
    ]
  }, swish_default = swish;

  // ../../ext/rb/src/sounds/js/flick.js
  var flick = {
    duration: 0.1,
    seed: 65,
    loudness: -21,
    lowpass: 6e3,
    highpass: 300,
    reverb: { mix: 0.05, decay: 0.2, predelay: 0.01, damp: 5e3 },
    layers: [
      {
        type: "noise",
        color: "pink",
        at: 0,
        gain: 0,
        pan: { from: -0.3, to: 0.5, time: 0.08 },
        filter: { type: "bandpass", freq: { from: 700, to: 1500, time: 0.075, curve: 2 }, q: 1 },
        env: { attack: 0.025, rise: 1.4, decay: 0.05, curve: 5 }
      }
    ]
  }, flick_default = flick;

  // ../../ext/rb/src/sounds/js/glint.js
  var glint = {
    duration: 0.8,
    seed: 147,
    loudness: -18,
    lowpass: 1e4,
    highpass: 500,
    reverb: { mix: 0.3, decay: 1.2, predelay: 0.01, damp: 8e3 },
    layers: [
      {
        type: "tone",
        freq: 1318.51,
        at: 0,
        gain: 0,
        fm: { ratio: 3.01, index: { from: 0.7, to: 0, time: 0.3 } },
        env: { attack: 2e-3, decay: 0.5, curve: 6 }
      },
      {
        type: "tone",
        freq: 1975.53,
        at: 0.03,
        gain: -8,
        fm: { ratio: 2, index: { from: 0.5, to: 0, time: 0.21 } },
        env: { attack: 2e-3, decay: 0.35, curve: 6 }
      },
      {
        type: "noise",
        color: "pink",
        at: 0,
        gain: -20,
        filter: { type: "bandpass", freq: { from: 2500, to: 6e3, time: 0.24, curve: 2 }, q: 0.6 },
        env: { attack: 0.04, rise: 1.5, decay: 0.2, curve: 4 }
      }
    ]
  }, glint_default = glint;

  // ../../ext/rb/src/sounds/js/silk.js
  var silk = {
    duration: 0.7,
    seed: 129,
    loudness: -18,
    lowpass: 6e3,
    highpass: 400,
    reverb: { mix: 0.12, decay: 0.6, predelay: 0.01, damp: 5e3 },
    layers: [
      {
        type: "noise",
        color: "pink",
        at: 0,
        gain: 0,
        pan: { from: 0.4, to: -0.4, time: 0.6 },
        filter: {
          type: "bandpass",
          freq: {
            points: [
              [0, 1100],
              [0.25, 1500],
              [0.6, 1400]
            ]
          },
          q: 0.6
        },
        env: { attack: 0.25, rise: 1.4, decay: 0.35, curve: 4 }
      },
      {
        type: "noise",
        color: "pink",
        gain: -22,
        filter: [
          { type: "highpass", freq: 3500, q: 0.5 },
          { type: "lowpass", freq: 7e3, q: 0.5 }
        ],
        env: { attack: 0.25, rise: 1.4, decay: 0.3, curve: 4 }
      }
    ]
  }, silk_default = silk;

  // ../../ext/rb/src/sounds/js/aurora.js
  var aurora = {
    duration: 3.4,
    seed: 107,
    loudness: -16,
    lowpass: 9500,
    highpass: 200,
    width: 0.8,
    reverb: { mix: 0.35, decay: 2.4, predelay: 0.01, damp: 7e3 },
    layers: [
      {
        type: "tone",
        freq: 739.99,
        at: 0,
        gain: -18.0916,
        pan: 72e-4,
        partials: [
          [1, 1, 1],
          [2.76, 0.036, 0.4],
          [5.4, 9e-3, 0.22]
        ],
        env: { attack: 25e-4, decay: 0.3394, curve: 6 }
      },
      {
        type: "tone",
        freq: 880,
        at: 0.2987,
        gain: -16.1903,
        pan: 0.5894,
        partials: [
          [1, 1, 1],
          [2.76, 0.036, 0.4],
          [5.4, 9e-3, 0.22]
        ],
        env: { attack: 25e-4, decay: 0.3339, curve: 6 }
      },
      {
        type: "tone",
        freq: 587.33,
        at: 0.4852,
        gain: -15.5421,
        pan: 0.1001,
        partials: [
          [1, 1, 1],
          [2.76, 0.036, 0.4],
          [5.4, 9e-3, 0.22]
        ],
        env: { attack: 25e-4, decay: 0.3339, curve: 6 }
      },
      {
        type: "tone",
        freq: 880,
        at: 0.6444,
        gain: -15.2751,
        pan: -0.3063,
        partials: [
          [1, 1, 1],
          [2.76, 0.036, 0.4],
          [5.4, 9e-3, 0.22]
        ],
        env: { attack: 25e-4, decay: 0.3762, curve: 6 }
      },
      {
        type: "tone",
        freq: 587.33,
        at: 0.7881,
        gain: -15.3802,
        pan: -0.2621,
        partials: [
          [1, 1, 1],
          [2.76, 0.036, 0.4],
          [5.4, 9e-3, 0.22]
        ],
        env: { attack: 25e-4, decay: 0.4273, curve: 6 }
      },
      {
        type: "tone",
        freq: 739.99,
        at: 0.9214,
        gain: -14.9475,
        pan: 0.1423,
        partials: [
          [1, 1, 1],
          [2.76, 0.036, 0.4],
          [5.4, 9e-3, 0.22]
        ],
        env: { attack: 25e-4, decay: 0.4573, curve: 6 }
      },
      {
        type: "tone",
        freq: 739.99,
        at: 1.0468,
        gain: -14.89,
        pan: -0.2229,
        partials: [
          [1, 1, 1],
          [2.76, 0.036, 0.4],
          [5.4, 9e-3, 0.22]
        ],
        env: { attack: 25e-4, decay: 0.2704, curve: 6 }
      },
      {
        type: "tone",
        freq: 987.77,
        at: 1.1661,
        gain: -15.5516,
        pan: 0.5063,
        partials: [
          [1, 1, 1],
          [2.76, 0.036, 0.4],
          [5.4, 9e-3, 0.22]
        ],
        env: { attack: 25e-4, decay: 0.4522, curve: 6 }
      },
      {
        type: "tone",
        freq: 987.77,
        at: 1.2804,
        gain: -16.351,
        pan: -0.6656,
        partials: [
          [1, 1, 1],
          [2.76, 0.036, 0.4],
          [5.4, 9e-3, 0.22]
        ],
        env: { attack: 25e-4, decay: 0.3523, curve: 6 }
      },
      {
        type: "tone",
        freq: 987.77,
        at: 1.3904,
        gain: -13.3427,
        pan: 0.3303,
        partials: [
          [1, 1, 1],
          [2.76, 0.036, 0.4],
          [5.4, 9e-3, 0.22]
        ],
        env: { attack: 25e-4, decay: 0.4743, curve: 6 }
      },
      {
        type: "tone",
        freq: 739.99,
        at: 1.4968,
        gain: -13.7301,
        pan: 0.1243,
        partials: [
          [1, 1, 1],
          [2.76, 0.036, 0.4],
          [5.4, 9e-3, 0.22]
        ],
        env: { attack: 25e-4, decay: 0.3743, curve: 6 }
      },
      {
        type: "tone",
        freq: 1174.66,
        at: 1.6001,
        gain: -13.8373,
        pan: -0.5232,
        partials: [
          [1, 1, 1],
          [2.76, 0.036, 0.4],
          [5.4, 9e-3, 0.22]
        ],
        env: { attack: 25e-4, decay: 0.3895, curve: 6 }
      },
      {
        type: "tone",
        freq: 1174.66,
        at: 1.7006,
        gain: -13.268,
        pan: -0.3837,
        partials: [
          [1, 1, 1],
          [2.76, 0.036, 0.4],
          [5.4, 9e-3, 0.22]
        ],
        env: { attack: 25e-4, decay: 0.4792, curve: 6 }
      },
      {
        type: "tone",
        freq: 987.77,
        at: 1.7986,
        gain: -12.8047,
        pan: 0.1544,
        partials: [
          [1, 1, 1],
          [2.76, 0.036, 0.4],
          [5.4, 9e-3, 0.22]
        ],
        env: { attack: 25e-4, decay: 0.4502, curve: 6 }
      },
      {
        type: "tone",
        freq: 1318.51,
        at: 1.8943,
        gain: -13.8992,
        pan: -0.4595,
        partials: [
          [1, 1, 1],
          [2.76, 0.036, 0.4],
          [5.4, 9e-3, 0.22]
        ],
        env: { attack: 25e-4, decay: 0.4893, curve: 6 }
      },
      {
        type: "tone",
        freq: 880,
        at: 1.9881,
        gain: -13.4153,
        pan: -0.4341,
        partials: [
          [1, 1, 1],
          [2.76, 0.036, 0.4],
          [5.4, 9e-3, 0.22]
        ],
        env: { attack: 25e-4, decay: 0.4241, curve: 6 }
      },
      {
        type: "tone",
        freq: 1174.66,
        at: 2.0799,
        gain: -13.951,
        pan: 0.017,
        partials: [
          [1, 1, 1],
          [2.76, 0.036, 0.4],
          [5.4, 9e-3, 0.22]
        ],
        env: { attack: 25e-4, decay: 0.3489, curve: 6 }
      },
      {
        type: "tone",
        freq: 1318.51,
        at: 2.1701,
        gain: -11.2508,
        pan: 0.0626,
        partials: [
          [1, 1, 1],
          [2.76, 0.036, 0.4],
          [5.4, 9e-3, 0.22]
        ],
        env: { attack: 25e-4, decay: 0.4166, curve: 6 }
      },
      {
        type: "tone",
        freq: 1318.51,
        at: 2.2587,
        gain: -11.5909,
        pan: -0.5821,
        partials: [
          [1, 1, 1],
          [2.76, 0.036, 0.4],
          [5.4, 9e-3, 0.22]
        ],
        env: { attack: 25e-4, decay: 0.4146, curve: 6 }
      },
      {
        type: "tone",
        freq: 1318.51,
        at: 2.3458,
        gain: -10.8537,
        pan: -0.5442,
        partials: [
          [1, 1, 1],
          [2.76, 0.036, 0.4],
          [5.4, 9e-3, 0.22]
        ],
        env: { attack: 25e-4, decay: 0.3766, curve: 6 }
      },
      {
        type: "tone",
        freq: 1174.66,
        at: 2.4316,
        gain: -11.4808,
        pan: 0.4744,
        partials: [
          [1, 1, 1],
          [2.76, 0.036, 0.4],
          [5.4, 9e-3, 0.22]
        ],
        env: { attack: 25e-4, decay: 0.4721, curve: 6 }
      },
      {
        type: "tone",
        freq: 987.77,
        at: 2.5161,
        gain: -12.6363,
        pan: -0.0568,
        partials: [
          [1, 1, 1],
          [2.76, 0.036, 0.4],
          [5.4, 9e-3, 0.22]
        ],
        env: { attack: 25e-4, decay: 0.4668, curve: 6 }
      },
      {
        type: "tone",
        freq: 1479.98,
        at: 2.5993,
        gain: -10.9264,
        pan: -0.0155,
        partials: [
          [1, 1, 1],
          [2.76, 0.036, 0.4],
          [5.4, 9e-3, 0.22]
        ],
        env: { attack: 25e-4, decay: 0.2785, curve: 6 }
      },
      {
        type: "tone",
        freq: 1174.66,
        at: 2.6815,
        gain: -9.4558,
        pan: 0.3227,
        partials: [
          [1, 1, 1],
          [2.76, 0.036, 0.4],
          [5.4, 9e-3, 0.22]
        ],
        env: { attack: 25e-4, decay: 0.455, curve: 6 }
      },
      {
        type: "tone",
        freq: 1479.98,
        at: 2.7626,
        gain: -11.5035,
        pan: 0.3882,
        partials: [
          [1, 1, 1],
          [2.76, 0.036, 0.4],
          [5.4, 9e-3, 0.22]
        ],
        env: { attack: 25e-4, decay: 0.3009, curve: 6 }
      },
      {
        type: "tone",
        freq: 1318.51,
        at: 2.8427,
        gain: -11.0248,
        pan: 0.377,
        partials: [
          [1, 1, 1],
          [2.76, 0.036, 0.4],
          [5.4, 9e-3, 0.22]
        ],
        env: { attack: 25e-4, decay: 0.3926, curve: 6 }
      },
      {
        type: "tone",
        freq: 1479.98,
        at: 2.9218,
        gain: -8.6218,
        pan: 0.1169,
        partials: [
          [1, 1, 1],
          [2.76, 0.036, 0.4],
          [5.4, 9e-3, 0.22]
        ],
        env: { attack: 25e-4, decay: 0.4721, curve: 6 }
      },
      {
        type: "tone",
        freq: 1479.98,
        at: 3,
        gain: -10.4593,
        pan: -0.0209,
        partials: [
          [1, 1, 1],
          [2.76, 0.036, 0.4],
          [5.4, 9e-3, 0.22]
        ],
        env: { attack: 25e-4, decay: 0.452, curve: 6 }
      },
      {
        type: "noise",
        color: "pink",
        gain: -14,
        filter: [
          { type: "highpass", freq: 2e3, q: 0.5 },
          { type: "lowpass", freq: { from: 3e3, to: 8e3, time: 3 }, q: 0.5 }
        ],
        env: { attack: 2.8, rise: 2, decay: 0.3, curve: 3 }
      },
      {
        type: "tone",
        wave: "sine",
        voices: 2,
        detune: 6,
        freq: 587.33,
        at: 0,
        gain: -12,
        filter: { type: "lowpass", freq: 6e3, q: 0.6 },
        env: { attack: 2.6, rise: 1.6, decay: 0.5, curve: 3 }
      },
      {
        type: "tone",
        wave: "sine",
        voices: 2,
        detune: 6,
        freq: 880,
        at: 0,
        gain: -14,
        filter: { type: "lowpass", freq: 6e3, q: 0.6 },
        env: { attack: 2.6, rise: 1.6, decay: 0.5, curve: 3 }
      },
      {
        type: "tone",
        wave: "sine",
        voices: 2,
        detune: 6,
        freq: 1479.98,
        at: 0,
        gain: -16,
        filter: { type: "lowpass", freq: 6e3, q: 0.6 },
        env: { attack: 2.6, rise: 1.6, decay: 0.5, curve: 3 }
      }
    ]
  }, aurora_default = aurora;

  // sound-entry.js
  var sounds = { tink: tink_default, swish: swish_default, flick: flick_default, glint: glint_default, silk: silk_default, aurora: aurora_default };
  return __toCommonJS(sound_entry_exports);
})();
