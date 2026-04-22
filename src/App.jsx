import { useState } from "react";
import ProfileScreen from "./ProfileScreen.jsx";
import InputScreen from "./InputScreen.jsx";
import ResultScreen from "./ResultScreen.jsx";

export default function App() {
  const [screen, setScreen] = useState("profile");
  const [profile, setProfile] = useState(null);
  const [result, setResult] = useState(null);

  if (screen === "profile") {
    return (
      <ProfileScreen
        onSave={(p) => { setProfile(p); setScreen("input"); }}
      />
    );
  }

  if (screen === "input") {
    return (
      <InputScreen
        profile={profile}
        onOrganize={(r) => { setResult(r); setScreen("result"); }}
        onEditProfile={() => setScreen("profile")}
      />
    );
  }

  return (
    <ResultScreen
      result={result}
      profile={profile}
      onReset={() => setScreen("input")}
    />
  );
}
