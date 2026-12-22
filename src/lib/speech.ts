"use client";

export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function stopSpeaking(): void {
  if (isSpeechSynthesisSupported()) {
    window.speechSynthesis.cancel();
  }
}

export function speakEnglish(
  text: string,
  options?: {
    accent?: "en-GB" | "en-US";
    rate?: number;
    onEnd?: () => void;
    onError?: () => void;
  }
): boolean {
  if (!isSpeechSynthesisSupported()) {
    options?.onError?.();
    return false;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const lang = options?.accent ?? "en-GB";
  utterance.lang = lang;
  utterance.rate = options?.rate ?? 0.92;

  const voices = window.speechSynthesis.getVoices();
  const matchedVoice =
    voices.find((v) => v.lang.toLowerCase().startsWith(lang.toLowerCase())) ||
    voices.find((v) => v.lang.toLowerCase().startsWith("en"));
  if (matchedVoice) {
    utterance.voice = matchedVoice;
  }

  utterance.onend = () => options?.onEnd?.();
  utterance.onerror = () => options?.onError?.();
  window.speechSynthesis.speak(utterance);
  return true;
}

/**
 * Safely releases all active microphone tracks immediately when user ends a session
 * or navigates away. Never keeps microphone open in background.
 */
export function releaseMediaStream(stream: MediaStream | null): void {
  if (!stream) return;
  stream.getTracks().forEach((track) => {
    try {
      track.stop();
    } catch {
      // Ignore already stopped tracks
    }
  });
}
