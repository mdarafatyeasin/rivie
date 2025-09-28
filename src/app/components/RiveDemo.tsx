"use client";
import { useState, useEffect } from "react";
import { useRive, useStateMachineInput } from "@rive-app/react-canvas";

export default function RiveDemo() {
  const [mounted, setMounted] = useState(false);
  const [currentState, setCurrentState] = useState("idle");

  // Always call Hooks
  const { rive, RiveComponent: MyRive } = useRive({
    src: "/israeli-avatar_2.riv",
    stateMachines: "State Machine",
    autoplay: true,
  });

  const isTalking = useStateMachineInput(rive, "State Machine", "isTalking");
  const visemeID = useStateMachineInput(rive, "State Machine", "VisemeID");

  useEffect(() => {
    setMounted(true);
  }, []);

  // Viseme update loop
  useEffect(() => {
    if (!mounted || !rive || !isTalking || !visemeID) return;

    let interval: NodeJS.Timer;
    if (currentState === "talk") {
      interval = setInterval(() => {
        visemeID.value = Math.floor(Math.random() * 6);
      }, 200);
    }

    return () => clearInterval(interval);
  }, [currentState, rive, isTalking, visemeID, mounted]);

  const handleTalk = () => {
    if (!isTalking) return;
    isTalking.value = true;
    setCurrentState("talk");
  };

  const handleIdle = () => {
    if (!isTalking) return;
    isTalking.value = false;
    setCurrentState("idle");
  };

  // Only render Rive after mounted to avoid SSR mismatch
  if (!mounted) return <div style={{ width: 400, height: 400 }} />;

  return (
    <div className="flex flex-col items-center gap-4 p-6">
      <MyRive style={{ width: 400, height: 400 }} />
      <div className="flex gap-2">
        <button
          onClick={handleTalk}
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          Talk
        </button>
        <button
          onClick={handleIdle}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Idle
        </button>
      </div>
      <p>Current State: {currentState}</p>
    </div>
  );
}
