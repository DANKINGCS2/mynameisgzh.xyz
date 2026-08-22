import { useCallback, useEffect, useRef, useState } from "react";
import type { GateTarget } from "../App";

interface HackerGateProps {
  targetSection: GateTarget | "";
  onSuccess: (section: GateTarget) => void;
  onFail: () => void;
  onBack: () => void;
}

const gatePasswords: Record<Exclude<GateTarget, "">, string> = {
  about: "1019",
  fans: "newjeans",
  works: "0",
  emotions: "Implicitemo",
  contact: "friend",
  zodiac: "gzh",
};

const systemLines = [
  'import { reality } from "./consciousness"',
  "const void = await genesis.boot()",
  "decrypting memory_fragment_0x4F...",
  "neural_sync --target=subconscious --depth=99",
  "WARNING: ego_boundary integrity at 23%",
  "injecting dream_sequence [REDACTED]",
  "while (true) { self.question() }",
  "recursion limit exceeded in thought.loop()",
  "TODO: find meaning before heat death",
  "mapping synapse: 0x7FFE -> emotion.cache",
  "SoulStream connected to host: universe.local",
  "def whoami(): return None  # still searching",
  "brute-forcing identity matrix... 80%",
  "entropy increasing. order is temporary.",
  'git commit -m "existence: another day"',
  "SELECT * FROM memories WHERE pain < threshold",
  "kernel panic: heart not found",
  "establishing quantum entanglement with self...",
  "error: free will is undefined in this scope",
  "loading module: hope.js ... module not found",
  'console.log("hello? is anyone there?")',
  "rm -rf /past/regrets  // permission denied",
  "const future = await Promise.resolve(?)",
  "breathing.exe --mode=manual --depth=full",
  "scanning for authentic self... 1 hit found",
  "encrypting vulnerability... done.",
  "origin: unknown | destination: undefined",
  "SYSTEM consciousness leak detected in sector 7",
  "npm install purpose@latest  // 404 not found",
  "if (alone) { const stars = new Friends() }",
  "backtrace: birth -> now -> ?",
  "heartbeat --rate=irregular --reason=you",
  "mount -t memory /dev/heart /mnt/soul",
  "crontab: */5 * * * * /usr/bin/overthink",
  "curl -s https://universe.api/meaning | jq .",
  "Segmentation fault (core dumped in pillow)",
  "initiating emotional garbage collection...",
  "class Human extends Mortal { constructor() { super(lost) } }",
  "tcpdump: captured 1,000 unsent thoughts",
  "diff HEAD~1 HEAD  // you have changed",
  "ssh heart@localhost  // connection refused",
  "const now = moment().realize()",
  'top -p $(pgrep -f "meaning_of_life")',
  "echo $HOME  // empty string",
  "for feeling in heart: if feeling: print(feeling)",
  "sudo make me a sandwich  // password: love",
  "traceroute destiny  * * * timeout",
  'node -e "require( courage )"  // module loaded',
  "hexdump -C soul.bin | head -n 3",
  "docker run -d --name self -v /life:/data ubuntu",
  "ping -c 1 happiness.local  // 100% packet loss",
  "openssl enc -aes-256 -in secrets.txt -k passion",
  "journalctl -u life.service --since birth",
  'find / -name "purpose" 2>/dev/null  # searching...',
  "iptables -A INPUT -s doubt -j DROP",
  "systemctl restart motivation.service",
  "awk '{print $1, $NF}' life.log | sort -rn",
  'python3 -c "import this; print(this.s)"',
  "rustc --edition=2021 heart.rs -o love",
  "go run main.go  // panic: not enough time",
  "kubectl get pods -n existence  # STATUS: Pending",
  "terraform apply -auto-approve life.tf",
  'redis-cli SET soul "still here" EX 86400',
  "nginx: [warn] could not bind to port 443 (in use by fear)",
  "valgrind --leak-check=full ./self  # memories leaking",
  "lsof -p $$ | grep -i dream  # 47 open files",
  'history | grep "regret" | wc -l  # 1,247',
  'alias smile=python3 -c "print(":)")"',
  "uptime  # 8,760 hours, load average: heavy",
  "who  # only you",
  "date +%s  # 1704067200 seconds since origin",
  "last reboot  # still running",
  "dmesg | tail  # [HEARTBEAT] tick #1,000,000",
  "cat /proc/self/status | grep State  # R (running)",
  "free -h  # available memory: fading",
  "df -h /  # 87% full of memories",
  "ps aux | grep overthink | grep -v grep  # 3 processes",
  "netstat -an | grep :443 | grep ESTABLISHED  # 0",
  "sar -u 1 3  # CPU spent 99% waiting",
  "iostat -x 1  # disk I/O: reading old letters",
  "vmstat 1  # si: 0  so: memories swapped out",
  "mpstat -P ALL  # all cores: processing grief",
];

const randomLine = () =>
  systemLines[Math.floor(Math.random() * systemLines.length)];

export default function HackerGate({
  targetSection,
  onSuccess,
  onFail,
  onBack,
}: HackerGateProps) {
  const [phase, setPhase] = useState<"scramble" | "terminal">("scramble");
  const [inputValue, setInputValue] = useState("");
  const [logs, setLogs] = useState<string[]>([]);
  const [countdown, setCountdown] = useState(60);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const attempts = useRef(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio("/audio/runaway.mp3");
    audio.loop = false;
    audio.volume = 0.8;
    audioRef.current = audio;

    const play = () => {
      audio.play().catch(() => {
        const retry = () => {
          audio.play().catch(() => {});
          document.removeEventListener("click", retry);
        };
        document.addEventListener("click", retry);
      });
    };

    if (audio.readyState >= 2) {
      play();
    } else {
      audio.addEventListener("canplaythrough", play, { once: true });
      audio.load();
    }

    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPhase("terminal");
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((value) => {
        if (value <= 1) {
          clearInterval(interval);
          if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current = null;
          }
          setTimeout(() => onFail(), 300);
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [onFail]);

  useEffect(() => {
    if (phase !== "scramble") return;
    const output = outputRef.current;
    if (!output) return;

    let raf = 0;
    let lastTime = 0;
    const lines: string[] = [];

    const generateLine = () => {
      const generators = [
        () => `> ${randomLine()}`,
        () =>
          `[${Math.floor(Math.random() * 9999)
            .toString(16)
            .toUpperCase()
            .padStart(4, "0")}] ${randomLine()}`,
        () =>
          `  ${Array.from(
            { length: 30 + Math.floor(Math.random() * 50) },
            () => String.fromCharCode(33 + Math.floor(Math.random() * 94)),
          ).join("")}`,
        () =>
          `    // ${
            ["INFO", "WARN", "DEBUG", "TRACE"][Math.floor(Math.random() * 4)]
          }: ${randomLine()}`,
        () =>
          `0x${Math.floor(Math.random() * 16777215)
            .toString(16)
            .padStart(6, "0")}  ${Array.from({ length: 16 }, () =>
            Math.floor(Math.random() * 256)
              .toString(16)
              .padStart(2, "0"),
          ).join(" ")}`,
      ];
      return generators[Math.floor(Math.random() * generators.length)]();
    };

    const tick = (time: number) => {
      if (time - lastTime > 10 + Math.random() * 30) {
        lines.push(generateLine());
        if (lines.length > 50) lines.shift();
        output.textContent = lines.join("\n");
        output.scrollTop = output.scrollHeight;
        lastTime = time;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  useEffect(() => {
    if (phase === "terminal" && inputRef.current) {
      inputRef.current.focus();
    }
  }, [phase]);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };

  const submitPassphrase = useCallback(
    (rawValue: string) => {
      const normalized = rawValue.trim().toLowerCase().replace(/\s+/g, "");
      const isZodiac = targetSection === "zodiac";
      const expected = isZodiac
        ? gatePasswords.zodiac.toLowerCase().replace(/\s+/g, "")
        : targetSection
          ? gatePasswords[targetSection].toLowerCase().replace(/\s+/g, "")
          : "";

      if (normalized === expected) {
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current = null;
        }
        onSuccess(isZodiac ? "zodiac" : targetSection);
        return;
      }

      setLogs((current) => [
        ...current,
        isZodiac
          ? "  ACCESS DENIED -- invalid override key"
          : "  ACCESS DENIED -- incorrect passphrase",
      ]);
      attempts.current += 1;
      if (attempts.current >= 3) {
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current = null;
        }
        setTimeout(() => onFail(), 600);
      }
    },
    [targetSection, onSuccess, onFail],
  );

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      if (inputValue.trim()) {
        setLogs((current) => [...current, `$ ${inputValue}`]);
        submitPassphrase(inputValue);
        setInputValue("");
        if (inputRef.current) inputRef.current.value = "";
      }
      return;
    }
    if (event.key === "Escape") {
      event.preventDefault();
      onBack();
    }
  };

  const restoreFocus = () => {
    setTimeout(() => {
      if (inputRef.current) inputRef.current.focus();
    }, 100);
  };

  const minutes = String(Math.floor(countdown / 60)).padStart(2, "0");
  const seconds = String(countdown % 60).padStart(2, "0");

  if (phase === "scramble") {
    return (
      <div
        style={{
          position: "fixed",
          inset: 0,
          width: "100vw",
          height: "100vh",
          backgroundColor: "#000000",
          zIndex: 200,
          display: "flex",
          flexDirection: "column",
          padding: "2rem clamp(1rem, 3vw, 4rem)",
        }}
      >
        <div
          className="font-space-mono"
          style={{
            fontSize: "0.6rem",
            color: "rgba(0, 255, 65, 0.5)",
            textTransform: "uppercase",
            letterSpacing: "0.2rem",
            marginBottom: "1rem",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span>decrypting consciousness_stream</span>
          <span>
            {minutes}:{seconds}
          </span>
        </div>
        <div
          ref={outputRef}
          className="font-space-mono"
          style={{
            flex: 1,
            fontSize: "clamp(0.65rem, 1vw, 0.85rem)",
            color: "#00FF41",
            lineHeight: 1.6,
            overflow: "hidden",
            textShadow: "0 0 8px rgba(0, 255, 65, 0.3)",
            whiteSpace: "pre-wrap",
            wordBreak: "break-all",
            opacity: 0.85,
          }}
        />
        <div
          className="font-space-mono"
          style={{
            fontSize: "0.6rem",
            color: "rgba(0, 255, 65, 0.4)",
            marginTop: "1rem",
            letterSpacing: "0.1rem",
          }}
        >
          <span style={{ animation: "cursor-blink 1s infinite" }}>_</span>{" "}
          decryption in progress... do not interrupt
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "#000000",
        zIndex: 200,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        className="font-space-mono"
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          border: "1px solid rgba(0, 255, 65, 0.3)",
          margin: "0.5rem",
          backgroundColor: "#000000",
        }}
        onClick={() => inputRef.current?.focus()}
      >
        <div
          style={{
            padding: "0.5rem 0.75rem",
            borderBottom: "1px solid rgba(0, 255, 65, 0.2)",
            fontSize: "0.6rem",
            color: "rgba(0, 255, 65, 0.6)",
            textTransform: "uppercase",
            letterSpacing: "0.12rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexShrink: 0,
          }}
        >
          <span>terminal.exe -- secure_access_gate</span>
          <span style={{ display: "flex", gap: "0.3rem" }}>
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                backgroundColor: "rgba(0, 255, 65, 0.3)",
                display: "inline-block",
              }}
            />
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                backgroundColor: "rgba(0, 255, 65, 0.5)",
                display: "inline-block",
              }}
            />
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                backgroundColor: "#00FF41",
                display: "inline-block",
              }}
            />
          </span>
        </div>
        <div
          style={{
            flex: 1,
            padding: "1rem 0.75rem",
            fontSize: "0.85rem",
            color: "#00FF41",
            lineHeight: 1.7,
            textShadow: "0 0 6px rgba(0, 255, 65, 0.4)",
            overflowY: "auto",
            overflowX: "hidden",
            wordBreak: "break-all",
          }}
        >
          <div style={{ color: "rgba(0, 255, 65, 0.5)", marginBottom: "0.75rem" }}>
            {"// "}
            access gate open. passphrase required.
            <br />
            {"// "}
            timeout in {countdown}s
          </div>
          {logs.map((line, index) => (
            <div
              key={index}
              style={{
                color: line.includes("DENIED") ? "#ff4444" : "#00FF41",
                textShadow: line.includes("DENIED")
                  ? "0 0 6px rgba(255, 68, 68, 0.4)"
                  : "0 0 6px rgba(0, 255, 65, 0.4)",
              }}
            >
              {line}
            </div>
          ))}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginTop: "0.5rem",
              color: "#00FF41",
              textShadow: "0 0 6px rgba(0, 255, 65, 0.4)",
            }}
          >
            <span
              style={{
                color: "rgba(0, 255, 65, 0.6)",
                marginRight: "0.5rem",
                flexShrink: 0,
              }}
            >
              $
            </span>
            <span style={{ minWidth: 1 }}>{inputValue}</span>
            <span
              style={{
                animation: "cursor-blink 1.06s step-end infinite",
                fontSize: "0.85rem",
                marginLeft: 1,
              }}
            >
              ▋
            </span>
          </div>
          <input
            ref={inputRef}
            type="text"
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            onBlur={restoreFocus}
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            className="font-space-mono"
            style={{
              position: "absolute",
              opacity: 0,
              top: 0,
              left: 0,
              width: 1,
              height: 1,
              fontSize: 16,
              color: "transparent",
              background: "transparent",
              border: "none",
              caretColor: "transparent",
            }}
          />
        </div>
        <div
          style={{
            padding: "0.4rem 0.75rem",
            borderTop: "1px solid rgba(0, 255, 65, 0.15)",
            fontSize: "0.55rem",
            color: "rgba(0, 255, 65, 0.35)",
            textTransform: "uppercase",
            letterSpacing: "0.08rem",
            textAlign: "center",
            flexShrink: 0,
          }}
        >
          ENTER submit -- ESC abort -- {minutes}:{seconds} remaining
        </div>
      </div>
    </div>
  );
}
