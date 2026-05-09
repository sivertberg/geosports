"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Polyline, useMapEvents, useMap } from "react-leaflet";
import L from "leaflet";
import { getDailyQuestions, getPracticeQuestions, getDayNumber } from "@/lib/daily";
import { haversineDistance, calculateScore, formatDistance } from "@/lib/scoring";
import { hasPlayedToday, getTodayResult, saveResult, getStreak } from "@/lib/storage";
import type { Question } from "@/lib/questions";

const TILES_LABELED = "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png";
const TILES_NO_LABELS = "https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png";

const guessIcon = new L.Icon({
  iconUrl: "data:image/svg+xml," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="%233b82f6" stroke="%231e293b" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="white"/></svg>`
  ),
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

const answerIcon = new L.Icon({
  iconUrl: "data:image/svg+xml," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28"><circle cx="14" cy="14" r="12" fill="%2322c55e" stroke="%231e293b" stroke-width="2"/><path d="M9 14l3 3 7-7" stroke="white" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  ),
  iconSize: [28, 28],
  iconAnchor: [14, 14],
});

type Phase = "start" | "playing" | "result" | "summary";

interface RoundResult {
  question: Question;
  guess: [number, number];
  distance: number;
  score: number;
}

function MapClickHandler({ onMapClick, disabled }: { onMapClick: (lat: number, lng: number) => void; disabled: boolean }) {
  useMapEvents({
    click(e) {
      if (!disabled) onMapClick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

function FitBounds({ guess, answer }: { guess: [number, number]; answer: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    const bounds = L.latLngBounds([guess, answer]);
    map.fitBounds(bounds, { padding: [60, 60], maxZoom: 10 });
  }, [map, guess, answer]);
  return null;
}

function ResetView() {
  const map = useMap();
  useEffect(() => {
    map.setView([20, 0], 2);
  }, [map]);
  return null;
}

function scoreEmoji(score: number): string {
  if (score >= 4500) return "🎯";
  if (score >= 3500) return "🔥";
  if (score >= 2000) return "⭐";
  if (score >= 1000) return "👍";
  return "😬";
}

function scoreCircle(score: number): string {
  if (score >= 3500) return "🟢";
  if (score >= 1500) return "🟡";
  return "🔴";
}

export default function Game() {
  const [phase, setPhase] = useState<Phase>("start");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentRound, setCurrentRound] = useState(0);
  const [guess, setGuess] = useState<[number, number] | null>(null);
  const [results, setResults] = useState<RoundResult[]>([]);
  const [hardMode, setHardMode] = useState(false);
  const [streak, setStreak] = useState({ current: 0, max: 0, gamesPlayed: 0 });
  const [playedToday, setPlayedToday] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isPractice, setIsPractice] = useState(false);
  const [mapKey, setMapKey] = useState(0);
  const confirmedRef = useRef(false);

  useEffect(() => {
    setStreak(getStreak());
    const alreadyPlayed = hasPlayedToday();
    setPlayedToday(alreadyPlayed);
    if (alreadyPlayed) {
      const todayResult = getTodayResult();
      if (todayResult) {
        const qs = getDailyQuestions();
        setQuestions(qs);
        setResults(qs.map((q, i) => ({
          question: q,
          guess: [0, 0],
          distance: todayResult.distances[i],
          score: todayResult.scores[i],
        })));
        setPhase("summary");
      }
    }
  }, []);

  const startGame = useCallback((practice: boolean) => {
    if (!practice && hasPlayedToday()) {
      const todayResult = getTodayResult();
      if (todayResult) {
        const qs = getDailyQuestions();
        setQuestions(qs);
        setResults(qs.map((q, i) => ({
          question: q,
          guess: [0, 0] as [number, number],
          distance: todayResult.distances[i],
          score: todayResult.scores[i],
        })));
        setIsPractice(false);
        setPhase("summary");
        return;
      }
    }
    const qs = practice ? getPracticeQuestions() : getDailyQuestions();
    setIsPractice(practice);
    setQuestions(qs);
    setCurrentRound(0);
    setResults([]);
    setGuess(null);
    setPhase("playing");
    setMapKey((k) => k + 1);
    confirmedRef.current = false;
  }, []);

  const handleMapClick = useCallback((lat: number, lng: number) => {
    if (phase !== "playing" || confirmedRef.current) return;
    setGuess([lat, lng]);
  }, [phase]);

  const confirmGuess = useCallback(() => {
    if (!guess || confirmedRef.current) return;
    confirmedRef.current = true;

    const q = questions[currentRound];
    const dist = haversineDistance(guess[0], guess[1], q.lat, q.lng);
    const pts = calculateScore(dist);

    const result: RoundResult = {
      question: q,
      guess,
      distance: dist,
      score: pts,
    };

    setResults((prev) => [...prev, result]);
    setPhase("result");
  }, [guess, questions, currentRound]);

  const nextRound = useCallback(() => {
    const next = currentRound + 1;
    if (next >= 5) {
      if (!isPractice) {
        const allResults = results;
        const scores = allResults.map((r) => r.score);
        const distances = allResults.map((r) => r.distance);
        saveResult(scores, distances);
        setStreak(getStreak());
        setPlayedToday(true);
      }
      setPhase("summary");
    } else {
      setCurrentRound(next);
      setGuess(null);
      setPhase("playing");
      setMapKey((k) => k + 1);
      confirmedRef.current = false;
    }
  }, [currentRound, results]);

  const shareResults = useCallback(() => {
    const total = results.reduce((a, r) => a + r.score, 0);
    const circles = results.map((r) => scoreCircle(r.score)).join("");
    if (isPractice) {
      const text = `GeoSports (Practice) — ${total.toLocaleString()} pts\n${circles}\ngeosports.app`;
      navigator.clipboard.writeText(text).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    } else {
      const dayNum = getDayNumber();
      const text = `GeoSports #${dayNum} — ${total.toLocaleString()} pts\n${circles}\ngeosports.app`;
      navigator.clipboard.writeText(text).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  }, [results, isPractice]);

  const currentQuestion = questions[currentRound];
  const totalScore = results.reduce((a, r) => a + r.score, 0);

  // Start screen
  if (phase === "start") {
    return (
      <div className="min-h-dvh bg-gradient-to-br from-slate-950 to-slate-900 text-slate-200 flex items-center justify-center px-4 font-sans">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 max-w-md w-full text-center">
          <div className="text-5xl mb-2">{"🌍"}</div>
          <h1 className="text-3xl font-extrabold text-white mb-1">GeoSports</h1>
          <p className="text-slate-500 mb-6">Daily sports geography game</p>

          {streak.gamesPlayed > 0 && (
            <div className="flex justify-center gap-6 mb-6 text-sm">
              <div>
                <div className="text-2xl font-bold text-white">{streak.current}</div>
                <div className="text-slate-500">Streak</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">{streak.max}</div>
                <div className="text-slate-500">Best</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">{streak.gamesPlayed}</div>
                <div className="text-slate-500">Played</div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between mb-6 px-2">
            <span className="text-sm text-slate-400">Hard mode (no labels)</span>
            <button
              onClick={() => setHardMode(!hardMode)}
              className={`w-12 h-6 rounded-full transition-colors relative ${hardMode ? "bg-blue-500" : "bg-slate-700"}`}
            >
              <div className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform ${hardMode ? "translate-x-6" : "translate-x-0.5"}`} />
            </button>
          </div>

          <button
            onClick={() => startGame(false)}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-white text-lg font-bold hover:from-blue-600 hover:to-blue-700 transition-all cursor-pointer"
          >
            {playedToday ? "View Today's Results" : "Play Today"}
          </button>

          <button
            onClick={() => startGame(true)}
            className="w-full py-3 mt-3 rounded-xl border border-slate-700 text-slate-300 text-base font-medium hover:bg-slate-800 transition-all cursor-pointer"
          >
            Practice
          </button>

          <p className="text-xs text-slate-600 mt-4">5 questions · Tap the map · Score by distance</p>
        </div>
      </div>
    );
  }

  // Summary screen
  if (phase === "summary") {
    return (
      <div className="min-h-dvh bg-gradient-to-br from-slate-950 to-slate-900 text-slate-200 flex items-center justify-center px-4 font-sans">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 max-w-md w-full text-center">
          <div className="text-4xl mb-2">{totalScore >= 20000 ? "🏆" : totalScore >= 12000 ? "🔥" : "🌍"}</div>
          <h2 className="text-2xl font-extrabold text-white mb-1">
            {isPractice ? "Practice Round" : `GeoSports #${getDayNumber()}`}
          </h2>
          <div className="text-4xl font-black text-white mb-1">{totalScore.toLocaleString()}</div>
          <div className="text-slate-500 mb-6">out of 25,000 pts</div>

          <div className="space-y-2 mb-6 text-left">
            {results.map((r, i) => (
              <div key={i} className="flex items-center gap-3 bg-slate-800/50 rounded-lg px-3 py-2">
                <span className="text-lg">{scoreEmoji(r.score)}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-slate-300 truncate">{r.question.text}</div>
                  <div className="text-xs text-slate-500">{r.question.answer} · {formatDistance(r.distance)}</div>
                </div>
                <span className="text-sm font-bold text-white whitespace-nowrap">{r.score.toLocaleString()}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-6 mb-6 text-sm">
            <div>
              <div className="text-2xl font-bold text-white">{streak.current}</div>
              <div className="text-slate-500">Streak</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{streak.max}</div>
              <div className="text-slate-500">Best</div>
            </div>
          </div>

          <button
            onClick={shareResults}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-green-500 to-green-600 text-white text-lg font-bold hover:from-green-600 hover:to-green-700 transition-all cursor-pointer"
          >
            {copied ? "Copied!" : "Share Results"}
          </button>

          {isPractice ? (
            <div className="flex gap-3 mt-3">
              <button
                onClick={() => setPhase("start")}
                className="flex-1 py-3 rounded-xl border border-slate-700 text-slate-300 font-medium hover:bg-slate-800 transition-all cursor-pointer"
              >
                Back
              </button>
              <button
                onClick={() => startGame(true)}
                className="flex-1 py-3 rounded-xl bg-blue-500 text-white font-bold hover:bg-blue-600 transition-all cursor-pointer"
              >
                Play Again
              </button>
            </div>
          ) : (
            <button
              onClick={() => setPhase("start")}
              className="w-full py-3 mt-3 rounded-xl border border-slate-700 text-slate-300 font-medium hover:bg-slate-800 transition-all cursor-pointer"
            >
              Back
            </button>
          )}
        </div>
      </div>
    );
  }

  // Playing + Result phases (map visible)
  const showResult = phase === "result";
  const lastResult = results[results.length - 1];

  return (
    <div className="h-dvh flex flex-col bg-slate-950 font-sans">
      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-800 px-4 py-3 flex items-center justify-between shrink-0">
        <div>
          <span className="text-white font-bold text-lg">GeoSports</span>
          {isPractice && <span className="text-amber-400 text-xs ml-2 font-medium">PRACTICE</span>}
          <span className="text-slate-500 text-sm ml-2">{currentRound + 1}/5</span>
        </div>
        <div className="text-sm text-slate-400 font-medium">
          {totalScore.toLocaleString()} pts
        </div>
      </div>

      {/* Question bar */}
      <div className="bg-slate-900/90 backdrop-blur border-b border-slate-800 px-4 py-3 shrink-0">
        <p className="text-white text-center font-medium text-sm sm:text-base">
          {currentQuestion?.text}
        </p>
      </div>

      {/* Progress dots */}
      <div className="bg-slate-900/90 flex justify-center gap-2 pb-2 shrink-0">
        {Array.from({ length: 5 }, (_, i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full ${
              i < results.length
                ? "bg-green-500"
                : i === currentRound
                ? "bg-blue-500"
                : "bg-slate-700"
            }`}
          />
        ))}
      </div>

      {/* Map */}
      <div className="flex-1 relative">
        <MapContainer
          key={mapKey}
          center={[20, 0]}
          zoom={2}
          minZoom={2}
          maxZoom={18}
          className="w-full h-full"
          zoomControl={false}
          attributionControl={false}
          worldCopyJump={true}
        >
          <TileLayer url={hardMode ? TILES_NO_LABELS : TILES_LABELED} />
          <MapClickHandler onMapClick={handleMapClick} disabled={showResult} />

          {!showResult && <ResetView />}

          {guess && !showResult && (
            <Marker position={guess} icon={guessIcon} />
          )}

          {showResult && lastResult && (
            <>
              <Marker position={lastResult.guess} icon={guessIcon} />
              <Marker position={[lastResult.question.lat, lastResult.question.lng]} icon={answerIcon} />
              <Polyline
                positions={[lastResult.guess, [lastResult.question.lat, lastResult.question.lng]]}
                color="#3b82f6"
                weight={2}
                dashArray="8 8"
              />
              <FitBounds
                guess={lastResult.guess}
                answer={[lastResult.question.lat, lastResult.question.lng]}
              />
            </>
          )}
        </MapContainer>

        {/* Result overlay */}
        {showResult && lastResult && (
          <div className="absolute bottom-0 left-0 right-0 z-[1000] bg-slate-900/95 backdrop-blur border-t border-slate-800 p-4">
            <div className="max-w-md mx-auto text-center">
              <div className="text-3xl mb-1">{scoreEmoji(lastResult.score)}</div>
              <div className="text-2xl font-black text-white">{lastResult.score.toLocaleString()} pts</div>
              <div className="text-slate-400 text-sm mb-1">{formatDistance(lastResult.distance)} away</div>
              <div className="text-green-400 text-sm font-medium mb-3">{lastResult.question.answer}</div>
              <button
                onClick={nextRound}
                className="px-8 py-3 rounded-xl bg-blue-500 text-white font-bold hover:bg-blue-600 transition-colors cursor-pointer"
              >
                {currentRound >= 4 ? "See Results" : "Next Question →"}
              </button>
            </div>
          </div>
        )}

        {/* Confirm button */}
        {guess && !showResult && (
          <div className="absolute bottom-4 left-0 right-0 z-[1000] flex justify-center">
            <button
              onClick={confirmGuess}
              className="px-8 py-3 rounded-xl bg-green-500 text-white font-bold text-lg shadow-lg hover:bg-green-600 transition-colors cursor-pointer"
            >
              Confirm Guess
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
