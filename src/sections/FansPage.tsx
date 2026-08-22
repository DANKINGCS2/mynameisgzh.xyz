import { Fragment, useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface FansPageProps {
  onBack: () => void;
}

const newJeansMembers = [
  {
    name: "Minji",
    img: "./images/minji.png",
    text: "是妈妈，是老婆，是女神，更是主人😘🥰🥵，我心中的 top1😍",
  },
  {
    name: "Hanni",
    img: "./images/hanni.png",
    text: "小面包🍞一枚啊，有那种妹妹感，炒鸡可爱🤩",
  },
  {
    name: "Haerin",
    img: "./images/haerin.png",
    text: "这是啥猫🤔，卡哇伊捏😻",
  },
  {
    name: "Danielle",
    img: "./images/danielle.png",
    text: "概念核心👑，最有气质💃之人👸，newjeans 缺不了你，五个人永远在一起💖",
  },
  {
    name: "Hyein",
    img: "./images/hyein.png",
    text: "忙内中的超模👠，无敌身材比例💯，前途无量👍",
  },
];

const groupCards = [
  {
    id: "newjeans",
    img: "./images/newjeans.jpg",
    caption: "我心中永远的第一，NewJeans never die.",
  },
  {
    id: "nmixx",
    img: "./images/nmixx.jpg",
    caption: "永远的糯米香香，美好的少女们在一起一辈子。",
  },
  {
    id: "group3",
    img: "./images/group3.jpg",
    caption: "虽然 26 年才通过 yt 认识你们，但你们的努力我一直看在眼里❤️，咖妹星途璀璨。",
  },
];

export default function FansPage({ onBack }: FansPageProps) {
  const [introVisible, setIntroVisible] = useState(true);
  const [contentVisible, setContentVisible] = useState(false);
  const [expanded, setExpanded] = useState<"newjeans" | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const handleEnded = () => {
      setIntroVisible(false);
      setContentVisible(true);
    };
    video.addEventListener("ended", handleEnded);
    video.play().catch(() => {
      const clickHandler = () => {
        video
          .play()
          .then(() => document.removeEventListener("click", clickHandler))
          .catch(() => {});
      };
      document.addEventListener("click", clickHandler);
    });
    return () => video.removeEventListener("ended", handleEnded);
  }, []);

  useEffect(() => {
    if (!contentVisible || !contentRef.current) return;
    const context = gsap.context(() => {
      gsap.from(".fans-avatar", {
        opacity: 0,
        scale: 0.8,
        duration: 1,
        ease: "power3.out",
      });
      gsap.from(".fans-bio", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 0.3,
        ease: "power3.out",
      });
      gsap.from(".fans-love", {
        opacity: 0,
        y: 20,
        duration: 0.6,
        delay: 0.6,
        ease: "power3.out",
      });
      gsap.from(".fans-group", {
        opacity: 0,
        y: 20,
        duration: 0.6,
        delay: 0.8,
        ease: "power3.out",
      });
      gsap.from(".fans-card", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.15,
        delay: 1,
        ease: "power3.out",
      });
    }, contentRef);
    return () => context.revert();
  }, [contentVisible]);

  useEffect(() => {
    if (!panelRef.current) return;
    if (expanded === "newjeans") {
      gsap.to(panelRef.current, {
        height: "auto",
        opacity: 1,
        duration: 0.6,
        ease: "power3.out",
      });
      gsap.from(".member-item", {
        opacity: 0,
        y: 30,
        stagger: 0.08,
        delay: 0.15,
        duration: 0.5,
        ease: "power3.out",
      });
    } else {
      gsap.to(panelRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.3,
        ease: "power3.in",
      });
    }
  }, [expanded]);

  const toggleGroup = (id: string) => {
    setExpanded((current) =>
      id === "newjeans" ? (current === "newjeans" ? null : "newjeans") : null,
    );
  };

  if (introVisible) {
    return (
      <div
        style={{
          position: "fixed",
          inset: 0,
          width: "100vw",
          height: "100vh",
          backgroundColor: "#000",
          zIndex: 200,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          style={{
            maxWidth: "100vw",
            maxHeight: "100vh",
            objectFit: "contain",
          }}
        >
          <source src="./video/fans-intro.mp4" type="video/mp4" />
        </video>
        <button
          onClick={() => {
            setIntroVisible(false);
            setContentVisible(true);
          }}
          className="font-space-mono"
          style={{
            position: "absolute",
            bottom: "2rem",
            right: "2rem",
            fontSize: "0.6rem",
            color: "rgba(255,255,255,0.4)",
            background: "transparent",
            border: "1px solid rgba(255,255,255,0.2)",
            borderRadius: 100,
            padding: "0.4rem 1rem",
            cursor: "pointer",
          }}
        >
          skip
        </button>
      </div>
    );
  }

  return (
    <div
      ref={contentRef}
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "#000",
        zIndex: 200,
        overflowY: "auto",
        overflowX: "hidden",
      }}
    >
      <button
        onClick={onBack}
        className="font-space-mono"
        style={{
          position: "fixed",
          top: "1rem",
          left: "1rem",
          zIndex: 50,
          fontSize: "0.7rem",
          color: "rgba(202,233,245,0.6)",
          background: "transparent",
          border: "1px solid rgba(202,233,245,0.3)",
          borderRadius: 100,
          padding: "0.5rem 1.2rem",
          cursor: "pointer",
        }}
      >
        {"← back"}
      </button>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "clamp(4rem,10vh,8rem) clamp(1.5rem,5vw,4rem)",
          maxWidth: 800,
          margin: "0 auto",
        }}
      >
        <div className="fans-avatar" style={{ marginBottom: "2rem" }}>
          <img
            src="./images/avatar.jpg"
            alt="avatar"
            loading="eager"
            style={{
              width: "clamp(100px,20vw,160px)",
              height: "clamp(100px,20vw,160px)",
              borderRadius: "50%",
              objectFit: "cover",
              border: "2px solid rgba(202,233,245,0.3)",
              boxShadow: "0 0 30px rgba(202,233,245,0.15)",
              display: "block",
            }}
          />
        </div>
        <div
          className="fans-bio font-space-mono"
          style={{
            textAlign: "center",
            color: "rgba(255,255,255,0.85)",
            fontSize: "clamp(0.85rem,1.5vw,1.05rem)",
            lineHeight: 2.2,
            marginBottom: "3rem",
          }}
        >
          <div>本人今年 15 岁，</div>
          <div>绝对绝对正常的清纯小男孩♂一枚呢，</div>
          <div>25 年初入坑 Kpop，</div>
          <div>24 年起就开始看电竞，</div>
          <div>内娱一直不怎么关注捏，</div>
          <div>很热爱音乐，期待与你相遇🥰</div>
        </div>
        <div
          className="fans-love"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            marginBottom: "0.5rem",
          }}
        >
          <img
            src="./images/heart.png"
            alt="heart"
            style={{ width: 28, height: 28 }}
          />
          <span
            className="font-icelantic"
            style={{
              fontSize: "clamp(1.5rem,4vw,2.5rem)",
              color: "#FFF",
              textTransform: "uppercase",
              letterSpacing: "0.15rem",
            }}
          >
            LOVE
          </span>
        </div>
        <div
          className="fans-group font-space-mono"
          style={{
            fontSize: "0.7rem",
            color: "rgba(202,233,245,0.5)",
            textTransform: "uppercase",
            letterSpacing: "0.2rem",
            marginBottom: "3rem",
          }}
        >
          GROUP
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "2rem",
            width: "100%",
          }}
        >
          {groupCards.map((group) => (
            <Fragment key={group.id}>
              <div
                className="fans-card"
                onClick={() => toggleGroup(group.id)}
                style={{
                  textAlign: "center",
                  cursor: "pointer",
                  border: "1px solid rgba(202,233,245,0.15)",
                  borderRadius: 12,
                  padding: "1rem",
                  transition: "border-color 0.3s ease",
                }}
                onMouseEnter={(event) => {
                  event.currentTarget.style.borderColor = "rgba(202,233,245,0.5)";
                }}
                onMouseLeave={(event) => {
                  event.currentTarget.style.borderColor = "rgba(202,233,245,0.15)";
                }}
              >
                <img
                  src={group.img}
                  alt=""
                  loading="lazy"
                  style={{
                    width: "100%",
                    maxWidth: 500,
                    borderRadius: 8,
                    objectFit: "cover",
                    marginBottom: "1rem",
                    pointerEvents: "none",
                  }}
                />
                <p
                  className="font-space-mono"
                  style={{
                    fontSize: "0.85rem",
                    color: "rgba(255,255,255,0.7)",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {group.caption}
                </p>
                <p
                  className="font-space-mono"
                  style={{
                    fontSize: "0.6rem",
                    color: "rgba(202,233,245,0.4)",
                    marginTop: "0.5rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.1rem",
                  }}
                >
                  {group.id === "newjeans"
                    ? expanded === "newjeans"
                      ? "▼ 点击收起成员"
                      : "▶ 点击展开成员"
                    : ""}
                </p>
              </div>
              {group.id === "newjeans" && (
                <div
                  ref={panelRef}
                  style={{
                    height: 0,
                    opacity: 0,
                    overflow: "hidden",
                    width: "100%",
                    marginTop: "2rem",
                  }}
                >
                  {expanded === "newjeans" && (
                    <>
                      <div
                        className="font-space-mono"
                        style={{
                          fontSize: "0.7rem",
                          color: "rgba(202,233,245,0.5)",
                          textTransform: "uppercase",
                          letterSpacing: "0.2rem",
                          textAlign: "center",
                          marginBottom: "2rem",
                        }}
                      >
                        {"✦ NewJeans Members ✦"}
                      </div>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                          gap: "1.5rem",
                        }}
                      >
                        {newJeansMembers.map((member) => (
                          <div
                            key={member.name}
                            className="member-item"
                            style={{
                              textAlign: "center",
                              border: "1px solid rgba(202,233,245,0.2)",
                              borderRadius: 12,
                              padding: "1.5rem 1rem",
                              backgroundColor: "rgba(202,233,245,0.03)",
                            }}
                          >
                            <img
                              src={member.img}
                              alt={member.name}
                              loading="lazy"
                              style={{
                                width: "100%",
                                maxWidth: 180,
                                height: 180,
                                objectFit: "cover",
                                borderRadius: 8,
                                marginBottom: "1rem",
                              }}
                            />
                            <h3
                              className="font-icelantic"
                              style={{
                                fontSize: "1.3rem",
                                color: "#FFF",
                                textTransform: "uppercase",
                                letterSpacing: "0.1rem",
                                margin: "0 0 0.5rem",
                              }}
                            >
                              {member.name}
                            </h3>
                            <p
                              className="font-space-mono"
                              style={{
                                fontSize: "0.8rem",
                                color: "rgba(255,255,255,0.65)",
                                lineHeight: 1.6,
                                margin: 0,
                              }}
                            >
                              {member.text}
                            </p>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}
            </Fragment>
          ))}
        </div>
        <div style={{ height: "4rem" }} />
      </div>
    </div>
  );
}
