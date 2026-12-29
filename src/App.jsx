import { AnimatePresence, motion } from "framer-motion";
import React, { useEffect, useState } from "react";

import {
  CONTACT_ITEMS,
  HERO_ICONS,
  SECTION_NAV_ITEMS,
} from "./data.js";

const PUBLIC_GALLERY_IMAGES = [
  "09c798f57e8a429e988cacebedc57a89.webp",
  "15bf469b81b194accee93ce42325e31b.webp",
  "2b1084204179f408ae1968e8fd15f503.webp",
  "2f24e84235b9267984e589a5f7d404aa.webp",
  "336cc6bf7ae1a5d5d2a8a616100c2a26.webp",
  "3b950d20a12768f24680a157c8ed1b19.webp",
  "42918600de1666314880a521c9e1561f.webp",
  "543bdcab5056f5d574eda91a7bf1227d.webp",
  "625197a61b4477f20b0bf8a3c861082c.webp",
  "658541cd03d1db2b5797b84d071e9c5d.webp",
  "73d3c8eb86e88100e6c14cd7fd7db81f.webp",
  "7ca39a73413f9ef68e8cfc8456734344.webp",
  "8fc91b327ed5b05eecba82f95115da69.webp",
  "911fb62fbb641459ef5221f1c25ef020.webp",
  "9708f9cddd3205a689459eb322989907.webp",
  "b1847029881ca99d171d8b7c05955b86.webp",
  "c68f0ede9fba5185ec76840220fcdcb3.webp",
  "d9222e75b6f2a6f29f1ab58a1ad1ceb3.webp",
  "db01fbfbe1250568c2a94f4b667259ee.webp",
  "e06c5cdcc0a17a697a0cf8d4a3c8f5a4.webp",
  "ebe59a5f3cd89b10eb5b140896acfcac.webp",
  "feae6a1774d66d47b384b38a114f291d.webp",
].map((file, index) => ({
  src: index === 0 ? "/media/restored/classroom-large-bricks.webp?v=20261228" : `/${file.replace(/\.webp$/, ".jpg")}`,
  title: [
    "齿轮传动小车",
    "彩色乐高创意搭建",
    "双联小屋作品",
    "大型机械结构搭建",
    "乐高工程作品与学员",
    "绿色机械结构",
    "彩色树形齿轮作品",
    "机器人与学员作品",
    "多层建筑作品",
    "黄色轮组小车",
    "升降机械结构",
    "机械车辆搭建现场",
    "黑色轮式机器人",
    "机器人机械臂",
    "黄色工程车作品",
    "课堂作品展示",
    "平板控制机器人",
    "旋转游乐设施",
    "彩色塔式作品",
    "编程控制智能小屋",
    "学员专注调试作品",
    "机器人手臂细节",
  ][index] || `学员作品 ${index + 1}`,
}));

const EVIDENCE_GALLERY_ITEMS = PUBLIC_GALLERY_IMAGES.map((item, index) => ({
  image: item.src,
  title: item.title,
  number: String(index + 1).padStart(2, "0"),
}));

const FEATURED_GALLERY_ITEMS = [2, 6, 12, 17, 18, 21].map((index) => EVIDENCE_GALLERY_ITEMS[index]);

const FEATURE_COURSE_IMAGES = [
  {
    num: "01",
    title: "智能小屋作品",
    src: "/media/feature-course-house.webp",
    alt: "智能小屋特色课作品展示",
    featured: true,
  },
  {
    num: "02",
    title: "动手调试现场",
    src: "/media/feature-course-debug.webp",
    alt: "学生调试智能小屋项目",
  },
  {
    num: "03",
    title: "编程控制联动",
    src: "/media/feature-course-code.webp",
    alt: "编程控制智能小屋机械结构",
  },
];

const ROBOT_PROJECT_IMAGES = [
  {
    num: "01",
    title: "智能三轮车结构",
    src: "/media/robot-trike-portrait.webp",
    alt: "智能三轮车机器人结构展示",
  },
  {
    num: "02",
    title: "赛道任务验证",
    src: "/media/robot-trike-field.webp",
    alt: "智能三轮车机器人赛道任务测试",
  },
];

const FOCUS_COURSE_IMAGES = [
  {
    label: "大颗粒",
    src: "/media/focus/focus-large-bricks.webp",
    alt: "AI 生成的大颗粒积木创意小屋搭建场景",
  },
  {
    label: "小颗粒",
    src: "/media/focus/focus-small-bricks.webp",
    alt: "AI 生成的小颗粒机械机器人调试场景",
  },
  {
    label: "WeDo",
    src: "/media/focus/focus-wedo.webp",
    alt: "AI 生成的 WeDo 电子积木与传感器调试场景",
  },
  {
    label: "Scratch",
    src: "/media/focus/focus-scratch.webp",
    alt: "AI 生成的 Scratch 图形化编程与机器人互动场景",
  },
];

const STORY_GALLERY_IMAGES = [
  { src: "/yt-webp/微信图片_20260630132702_36_167.webp", label: "生日会 · 手提小灯笼" },
  { src: "/yt-webp/微信图片_20260630132702_37_167.webp", label: "生日会 · 分享蛋糕" },
  { src: "/yt-webp/微信图片_20260630132703_38_167.webp", label: "生日会 · 欢乐时刻" },
  { src: "/yt-webp/微信图片_20260630132704_39_167.webp", label: "生日会 · 活动现场" },
  { src: "/yt-webp/微信图片_20260630132705_40_167.webp", label: "生日会 · 亲子陪伴" },
  { src: "/yt-webp/微信图片_20260630132706_41_167.webp", label: "生日会 · 一起动手" },
  { src: "/yt-webp/微信图片_20260630132706_42_167.webp", label: "生日会 · 家庭合影" },
  { src: "/yt-webp/微信图片_20260630132708_44_167.webp", label: "生日会 · 开心合影" },
  { src: "/yt-webp/微信图片_20260630133306_46_167.webp", label: "生日会 · 创意搭建" },
  { src: "/yt-webp/微信图片_20260630133307_47_167.webp", label: "生日会 · 专注创作" },
  { src: "/yt-webp/微信图片_20260630133308_48_167.webp", label: "生日会 · 纸飞机挑战" },
  { src: "/yt-webp/微信图片_20260630133311_49_167.webp", label: "生日会 · 收获满满" },
  { src: "/yt-webp/微信图片_20260630133312_50_167.webp", label: "生日会 · 亲子共学" },
  { src: "/yt-webp/微信图片_20260630133313_51_167.webp", label: "生日会 · 集体留念" },
  { src: "/yt-webp/微信图片_20260630132707_43_167.webp", label: "生日会 · 欢乐共创" },
].map((item) => ({ ...item, src: encodeURI(item.src) }));

function SectionNav() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const sectionIds = SECTION_NAV_ITEMS.map((item) => item.id);
    let frame = null;

    const updateActiveSection = () => {
      frame = null;
      const marker = window.scrollY + window.innerHeight * 0.36;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (section && section.offsetTop <= marker) current = id;
      }
      setActiveSection(current);
    };

    const handleScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const scrollToSection = (id) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="section-nav" aria-label="Page navigation">
      {SECTION_NAV_ITEMS.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          className={`section-nav-button ${activeSection === id ? "is-active" : ""}`}
          onClick={() => scrollToSection(id)}
          aria-label={label}
          aria-current={activeSection === id ? "location" : undefined}
        >
          <span>{label}</span>
          <i />
        </button>
      ))}
    </nav>
  );
}

function QrModal({ src, label, onClose }) {
  const { X } = HERO_ICONS;

  useEffect(() => {
    const onKeyDown = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div className="qr-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
        <motion.div className="qr-modal-card" initial={{ opacity: 0, scale: 0.94, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.94, y: 16 }} onClick={(e) => e.stopPropagation()}>
          <button type="button" onClick={onClose} className="icon-button" aria-label="关闭">
            <X className="icon-small" />
          </button>
          <p className="section-kicker">{label}</p>
          <img src={src} alt={label} className="qr-modal-image" />
          <p className="muted-copy">长按或扫码查看</p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="brand-mark">
        <span />
        <strong>杨陶</strong>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.08 }} className="header-role">
        乐启享机器人 · 教学主管
      </motion.div>
    </header>
  );
}

const SHOWCASE_SLIDES = [
  {
    id: "build",
    background: "#d56a92",
    wordTop: "BUILD",
    wordBottom: "FUN",
    tag: "课程方向 01",
    title: "乐高搭建",
    spec: "大颗粒启蒙 + 小颗粒结构",
    description: "从一块积木开始，把脑海里的想法搭成能看见、能讲述的作品。",
    image: "/media/focus/focus-large-bricks.webp",
    imageAlt: "AI 生成的大颗粒积木创意搭建场景",
    sideImage: "/2b1084204179f408ae1968e8fd15f503.jpg",
    sideAlt: "学员双联小屋作品",
    tags: ["大颗粒启蒙", "小颗粒结构", "作品表达"],
  },
  {
    id: "robot",
    background: "#8674d0",
    wordTop: "ROBOT",
    wordBottom: "MOVE",
    tag: "课程方向 02",
    title: "机器人编程",
    spec: "结构 + 传感器 + 程序控制",
    description: "从机械结构到传感控制，让孩子在调试中理解每一步指令为什么有效。",
    image: "/media/focus/focus-small-bricks.webp",
    imageAlt: "AI 生成的小颗粒机械机器人调试场景",
    sideImage: "/media/robot-trike-portrait.webp",
    sideAlt: "服务三轮车机器人结构作品",
    tags: ["机械结构", "传感器控制", "任务调试"],
  },
  {
    id: "code",
    background: "#e2935d",
    wordTop: "CODE",
    wordBottom: "MAKE",
    tag: "课程方向 03",
    title: "少儿编程",
    spec: "动画故事 + 互动游戏 + AI 创作",
    description: "用图形化编程建立逻辑，再把 AI 当成思考与创作的工具，完成自己的互动作品。",
    image: "/media/courses/scratch-coding.webp",
    imageAlt: "AI 生成的 Scratch 图形化编程界面、太空猫互动游戏与桌面机器人",
    sideImage: "/media/focus/focus-wedo.webp",
    sideAlt: "AI 生成的电子积木与传感器调试场景",
    tags: ["逻辑训练", "互动游戏", "AI 创作"],
  },
];

const COURSE_BLOCKS = [
  {
    id: "lego-building",
    tone: "pink",
    number: "01",
    accent: "#e278a0",
    english: "BUILD & MECHANISM",
    title: "乐高搭建",
    tagline: "从“搭出来”，到“动起来”",
    description: "从大颗粒建立空间感、手眼协调和表达兴趣，再进入小颗粒机械结构，认识齿轮、杠杆、轴、轮与稳定连接，让作品从静态造型走向可动装置。",
    image: "/media/courses/lego-building.webp",
    imageAlt: "AI 生成的乐高搭建课程视觉图：孩子用大颗粒和小颗粒搭建带齿轮、车轮的机械模型",
    path: [
      { title: "大颗粒启蒙", text: "认识形状、颜色与连接，完成有主题的创意搭建。" },
      { title: "小颗粒结构", text: "学习重心、支撑、加固、齿轮与传动。" },
      { title: "机械创作", text: "把结构和功能结合，完成可操作、可展示的作品。" },
    ],
    skills: ["空间想象", "动手实践", "结构思维", "问题解决"],
    output: "主题搭建作品、齿轮传动装置、可动机械模型。",
  },
  {
    id: "robot-programming",
    tone: "purple",
    number: "02",
    accent: "#9787ef",
    english: "ROBOT & CONTROL",
    title: "机器人编程",
    tagline: "让结构响应程序，让机器人完成任务",
    description: "把机械结构与电机、传感器、控制器连接起来，学习任务拆解、程序控制和反复调试。重点不是套模板，而是理解机器人为什么能感知、判断和行动。",
    image: "/media/courses/robot-programming.webp",
    imageAlt: "AI 生成的机器人编程课程视觉图：孩子调试带传感器、电机、控制盒和任务线路的轮式机器人",
    path: [
      { title: "结构搭建", text: "设计车身或机械臂，让动力能够稳定传递。" },
      { title: "电子控制", text: "认识电机、传感器、控制器与正确连线。" },
      { title: "编程调试", text: "用顺序、循环、条件控制动作，并围绕任务持续测试。" },
    ],
    skills: ["工程思维", "逻辑控制", "调试耐心", "团队协作"],
    output: "能完成指定任务的机器人、调试记录与任务展示。",
  },
  {
    id: "scratch-coding",
    tone: "orange",
    number: "03",
    accent: "#f0a065",
    english: "CODE & CREATE",
    title: "Scratch 编程",
    tagline: "把想法做成能玩、能讲、能修改的互动作品",
    description: "从角色、事件和指令开始，逐步掌握顺序、循环、条件、变量与克隆，完成动画、小游戏和互动故事。课程也会融入 AI 辅助构思与表达，但强调先独立思考，再使用工具。",
    image: "/media/courses/scratch-coding.webp",
    imageAlt: "AI 生成的 Scratch 编程课程视觉图：电脑显示彩色积木编程界面和太空猫互动游戏",
    path: [
      { title: "动画与故事", text: "认识角色、造型、声音、事件与指令。" },
      { title: "游戏逻辑", text: "掌握顺序、循环、条件、变量与计分。" },
      { title: "综合创作", text: "设计关卡和交互，测试、修改并讲清创作思路。" },
    ],
    skills: ["编程逻辑", "创意表达", "算法启蒙", "AI 协作"],
    output: "可以试玩的互动小游戏、动画故事与作品展示稿。",
  },
  {
    id: "ai-teaching",
    tone: "mint",
    number: "04",
    accent: "#79d9c5",
    english: "AI & CREATION",
    title: "AI 教学",
    tagline: "让 AI 成为教学提效与创作的工具",
    description: "从教师备课、项目复盘到学生 AI 创作，学习如何提问、判断、修改和表达。强调先思考再使用 AI，让技术真正服务于教学与作品，而不是替代思考。",
    image: "/media/courses/ai-teaching.webp",
    imageAlt: "AI 教学课程视觉图：教师与学生通过平板上的 AI 构思网络、图卡和手绘笔记共同探究",
    path: [
      { title: "AI 辅助备课", text: "用 AI 梳理课程框架、分层任务、课堂提问和反馈初稿。" },
      { title: "AI 辅助复盘", text: "把项目过程整理为成长记录、下一步建议与展示提纲。" },
      { title: "AI 素养创作", text: "练习提问、查证、构思、修改和表达，完成可展示的作品。" },
    ],
    skills: ["AI 提问", "信息判断", "教学提效", "创意表达"],
    output: "AI 辅助教学包、项目成长反馈、学生 AI 互动作品。",
  },
];

function LegacyHeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = SHOWCASE_SLIDES[activeSlide];

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setActiveSlide((current) => (current + 1) % SHOWCASE_SLIDES.length);
    }, 7000);
    return () => window.clearTimeout(timer);
  }, [activeSlide]);

  const showPrevious = () => {
    setActiveSlide((current) => (current - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length);
  };

  const showNext = () => {
    setActiveSlide((current) => (current + 1) % SHOWCASE_SLIDES.length);
  };

  return (
    <section id="hero" className={`hero-section pop-showcase pop-showcase--${slide.id}`} style={{ "--pop-bg": slide.background }}>
      <div className="hero-background" aria-hidden="true" data-testid="hero-background">
        <img src="/media/feature-course-house.webp" alt="" loading="eager" decoding="async" fetchPriority="high" />
      </div>

      <div className="pop-showcase__texture" aria-hidden="true" />
      <h1 data-testid="hero-type-lines" className="sr-only">
        跟杨陶一起，把好奇心搭成作品。乐高搭建、机器人编程、少儿编程与 AI 教育。
      </h1>

      <div className="pop-showcase__stage">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            className="pop-showcase__word pop-showcase__word--top"
            aria-hidden="true"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -22 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            {slide.wordTop}
          </motion.div>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${slide.id}-bottom`}
            className="pop-showcase__word pop-showcase__word--bottom"
            aria-hidden="true"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            {slide.wordBottom}
          </motion.div>
        </AnimatePresence>

        <div className="pop-showcase__visual">
          <span className="pop-showcase__halo" aria-hidden="true" />
          <AnimatePresence mode="wait">
            <motion.figure
              key={slide.id}
              className="pop-showcase__main-image"
              initial={{ opacity: 0, scale: 0.82, rotate: -9 }}
              animate={{ opacity: 1, scale: 1, rotate: -5 }}
              exit={{ opacity: 0, scale: 0.88, rotate: 2 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <img src={slide.image} alt={slide.imageAlt} loading="eager" decoding="async" />
            </motion.figure>
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <motion.figure
              key={`${slide.id}-side`}
              className="pop-showcase__side-image"
              initial={{ opacity: 0, scale: 0.7, rotate: 8 }}
              animate={{ opacity: 1, scale: 1, rotate: 6 }}
              exit={{ opacity: 0, scale: 0.72 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <img src={slide.sideImage} alt={slide.sideAlt} loading="eager" decoding="async" />
            </motion.figure>
          </AnimatePresence>
          <motion.span
            key={`${slide.id}-badge`}
            className="pop-showcase__badge"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
          >
            {slide.tag}
          </motion.span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${slide.id}-variant`}
            className="pop-showcase__variant"
            aria-live="polite"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 18 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="pop-showcase__pill">杨陶 · 乐启享机器人教学主管</span>
            <h2>{slide.title}</h2>
            <p>{slide.spec}</p>
            <div className="pop-showcase__tags">
              {slide.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {slide.id === "code" ? (
          <motion.div
            className="pop-showcase__code-stack"
            aria-hidden="true"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.48, delay: 0.12 }}
          >
            <span className="pop-code-block pop-code-block--event">当 绿旗 被点击</span>
            <span className="pop-code-block pop-code-block--loop">重复执行 3 次</span>
            <span className="pop-code-block pop-code-block--if">如果 碰到星星</span>
            <span className="pop-code-block pop-code-block--say">说：看我的作品！</span>
          </motion.div>
        ) : null}

        <AnimatePresence mode="wait">
          <motion.p
            key={`${slide.id}-desc`}
            className="pop-showcase__description"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, delay: 0.05 }}
          >
            {slide.description}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="pop-showcase__bar">
        <div className="pop-showcase__auth">
          <button type="button" className="pop-showcase__btn pop-showcase__btn--ghost" onClick={() => document.getElementById("evidence")?.scrollIntoView({ behavior: "smooth" })}>
            看教学案例
          </button>
          <button type="button" className="pop-showcase__btn pop-showcase__btn--ghost" onClick={() => document.getElementById("ai-practice")?.scrollIntoView({ behavior: "smooth" })}>
            认识 AI 教学
          </button>
        </div>
        <div className="pop-showcase__counter" aria-live="polite">
          <strong>{String(activeSlide + 1).padStart(2, "0")}</strong>
          <span>/ {String(SHOWCASE_SLIDES.length).padStart(2, "0")}</span>
        </div>
        <div className="pop-showcase__step">
          <button type="button" aria-label="上一个课程方向" onClick={showPrevious}>←</button>
          <span>{slide.title}</span>
          <button type="button" aria-label="下一个课程方向" onClick={showNext}>→</button>
        </div>
        <button type="button" data-testid="btn-scroll" className="pop-showcase__btn pop-showcase__btn--solid" onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}>
          继续了解 ↓
        </button>
      </div>
    </section>
  );
}

export const CORE_HERO_ITEMS = [
  {
    id: "lego-building",
    number: "01",
    title: "乐高搭建",
    meta: "大颗粒 · 小颗粒 · 机械结构",
    desc: "从动手拼搭到齿轮传动，完成可动作品。",
    image: "/media/courses/lego-building.webp",
    target: "course-lego-building",
    accent: "#e278a0",
  },
  {
    id: "robot-programming",
    number: "02",
    title: "机器人编程",
    meta: "结构 · 传感器 · 程序控制",
    desc: "让机器人感知、判断并完成真实任务。",
    image: "/media/courses/robot-programming.webp",
    target: "course-robot-programming",
    accent: "#9787ef",
  },
  {
    id: "scratch-coding",
    number: "03",
    title: "Scratch 编程",
    meta: "动画 · 游戏 · 互动创作",
    desc: "用图形化编程建立逻辑，把想法做成作品。",
    image: "/media/courses/scratch-coding.webp",
    target: "course-scratch-coding",
    accent: "#f0a065",
  },
  {
    id: "ai-teaching",
    number: "04",
    title: "AI 教学",
    meta: "备课提效 · 项目复盘 · AI 素养",
    desc: "让 AI 进入真实教学流程，提升效率与创造力。",
    target: "course-ai-teaching",
    accent: "#79d9c5",
    ai: true,
  },
];

export function CoreCourseGrid() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="core-hero__courses">
      <div className="core-hero__courses-head">
        <span>核心课程</span>
        <small>点击卡片查看详细内容</small>
      </div>
      <div className="core-hero__grid">
        {CORE_HERO_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`core-course-card ${item.ai ? "core-course-card--ai" : ""}`}
            style={{ "--card-accent": item.accent }}
            onClick={() => scrollTo(item.target)}
          >
            {item.image ? <img src={item.image} alt="" loading="eager" decoding="async" /> : <span className="core-course-card__ai-mark" aria-hidden="true">AI</span>}
            <span className="core-course-card__content">
              <span className="core-course-card__top">
                <b>{item.number}</b>
                <i>{item.ai ? "教学实践" : "核心课程"}</i>
              </span>
              <span className="core-course-card__bottom">
                <strong>{item.title}</strong>
                <small>{item.meta}</small>
                <em>{item.desc}</em>
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function HeroSection() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="hero" className="hero-section core-hero">
      <div className="hero-background" aria-hidden="true" data-testid="hero-background">
        <img src="/media/feature-course-house.webp" alt="" loading="eager" decoding="async" fetchPriority="high" />
      </div>

      <motion.div
        className="core-hero__inner core-hero__inner--solo"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: "easeOut" }}
      >
        <div className="core-hero__copy">
          <p className="core-hero__eyebrow">杨陶 · 乐启享机器人教学主管</p>
          <h1 data-testid="hero-type-lines" className="hero-type-lines">
            <span className="hero-name-line">跟杨陶一起</span>
            <span className="hero-value-line">把好奇心搭成作品</span>
          </h1>
          <p className="core-hero__statement">
            我是杨陶，现在主要带乐高搭建、机器人编程、Scratch 编程与 AI 教学。陪孩子在真实项目中学会动手、思考、表达和创造。
          </p>
          <div className="hero-role-line">
            <span />
            6 年一线教学与教研 · 湖北宜昌
          </div>
          <div className="core-hero__actions">
            <button
              type="button"
              className="core-hero__primary"
              data-testid="btn-scroll"
              onClick={() => scrollTo("courses")}
            >
              查看核心课程 →
            </button>
            <button type="button" className="core-hero__secondary" onClick={() => scrollTo("ai-practice")}>
              关于 AI 教学 →
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function MarqueeStrip() {
  const credentials = [
    { value: "6 年", label: "一线教学与教研" },
    { value: "4 大方向", label: "搭建 · 机器人 · 编程 · AI" },
    { value: "22 件", label: "课堂作品持续记录" },
    { value: "2 类", label: "AI 备课与项目复盘实践" },
  ];

  return (
    <section id="marquee" className="credential-strip" aria-label="教学概览">
      <div className="section-shell credential-grid">
        {credentials.map((item) => (
          <div key={item.value} className="credential-item">
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function CourseDetailSection() {
  return (
    <section id="courses" className="course-detail-section">
      <div className="section-shell">
        <header className="course-detail-head">
          <div>
            <p className="section-kicker">课程体系 / Courses</p>
            <h2>
              四个方向，
              <br />
              <span>四条清晰的成长路径。</span>
            </h2>
          </div>
          <p>从动手搭建到机械结构，从电子控制、图形化编程到 AI 教学，每个板块都包含学习路径、课堂训练和阶段作品，让孩子知道每一次学习最终会走向哪里。</p>
        </header>

        <CoreCourseGrid />

        <div className="course-detail-list">
          {COURSE_BLOCKS.map((course) => (
            <article
              key={course.id}
              id={`course-${course.id}`}
              className={`course-detail-card course-detail-card--${course.tone}`}
              style={{ "--course-accent": course.accent }}
            >
              <div className="course-detail-media">
                <figure>
                  <img src={course.image} alt={course.imageAlt} loading="lazy" decoding="async" />
                </figure>
                <span className="course-detail-number" aria-hidden="true">{course.number}</span>
                <span className="course-detail-visual-label">AI 课程视觉示意</span>
              </div>

              <div className="course-detail-copy">
                <div className="course-detail-intro">
                  <p className="course-detail-english">{course.english}</p>
                  <h3>{course.title}</h3>
                  <strong>{course.tagline}</strong>
                  <p>{course.description}</p>
                </div>

                <div className="course-detail-path">
                  <h4>学习路径</h4>
                  <ol>
                    {course.path.map((step, index) => (
                      <li key={step.title}>
                        <b>{String(index + 1).padStart(2, "0")}</b>
                        <div>
                          <span>{step.title}</span>
                          <p>{step.text}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="course-detail-meta">
                  <div className="course-detail-skills">
                    <h4>课堂会练到</h4>
                    <div>
                      {course.skills.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>
                  </div>
                  <div className="course-detail-output">
                    <h4>阶段作品</h4>
                    <p>{course.output}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="editorial-section about-section">
      <div className="section-shell about-grid">
        <div className="about-visual">
          <figure className="about-project-frame">
            <img src="/media/yang.webp?v=20261228" alt="杨陶老师" loading="lazy" decoding="async" />
            <figcaption>杨陶 · 乐启享机器人教学主管</figcaption>
          </figure>
        </div>
        <div className="about-copy">
          <p className="section-kicker">关于杨陶</p>
          <h2>让孩子从拼搭到编程，一步一步看见自己的作品。</h2>
          <p>我是杨陶，乐启享机器人教学主管，有 6 年一线教学与教研经验。现在主要带乐高搭建、机器人编程和少儿编程，陪孩子在动手实践中理解结构、逻辑与表达。</p>
          <p>我关注的不只是孩子会不会搭、会不会点，而是能不能把兴趣转化成愿意表达、愿意完成、愿意继续探索的作品，也把 AI 作为支持思考与创作的工具，而不是替代思考的答案。</p>
          <blockquote>教育不是把答案交给学生，而是点亮他们愿意继续探索的状态。</blockquote>
        </div>
      </div>
    </section>
  );
}

function AiPracticeSection() {
  const importance = [
    {
      audience: "对教师",
      title: "把时间还给教学判断",
      desc: "AI 可以参与资料归纳、课程框架生成、分层任务改写、课堂问题设计和反馈初稿整理。教师从大量重复整理中抽身，把时间留给课堂观察、个别引导和价值判断。",
    },
    {
      audience: "对学生",
      title: "让表达与反馈更及时",
      desc: "AI 能帮助孩子整理思路、扩展方案、优化作品说明，也能让过程性反馈更具体。但使用的前提是先动手、先思考、先验证，避免把生成结果直接当成答案。",
    },
    {
      audience: "对未来",
      title: "把 AI 素养变成基本功",
      desc: "未来需要的不只是会打开某个工具，而是能提出好问题、判断信息质量、拆解任务，并与 AI 协作解决真实问题。越早建立正确使用习惯，越能主动驾驭技术。",
    },
  ];

  const offerings = [
    {
      number: "01",
      audience: "面向教师备课与课堂实施",
      title: "可执行的教学包",
      desc: "把课程目标转成一份教师能够直接试做、学生能够逐步完成的教学方案，而不是一份停留在纸面上的课程目录。",
      items: ["课程框架与教学目标", "分层任务与课堂提问", "常见错误与调试提示"],
    },
    {
      number: "02",
      audience: "面向项目复盘与成长沟通",
      title: "看得懂的成长反馈",
      desc: "把搭建、编程、调试和展示过程整理成具体证据，让学生知道自己的进步，也让家长看见学习是如何发生的。",
      items: ["项目过程与能力观察", "个性化下一步学习建议", "作品说明与展示提纲"],
    },
    {
      number: "03",
      audience: "面向学生 AI 素养与作品创作",
      title: "真实的 AI 创作体验",
      desc: "引导学生用 AI 辅助提问、构思、查证、修改和表达，但不直接代写代做，最终完成属于自己的互动作品。",
      items: ["提问、查证与信息判断", "AI 辅助构思和修改", "可演示、可讲述的作品"],
    },
  ];

  const processSteps = [
    { title: "先定目标", desc: "教师先明确学生基础、课程目标、器材条件和最终作品，不让 AI 代替教学设计。" },
    { title: "再给框架", desc: "向 AI 说明目标、限制、输出格式和评价标准，生成课程初稿与备选方案。" },
    { title: "教师试做", desc: "教师逐项筛选、验证事实、亲自试做，删除不适合学生的内容与表达。" },
    { title: "进入课堂", desc: "学生动手、编程、调试和展示；教师记录真实困难、解决策略与课堂反馈。" },
    { title: "复盘迭代", desc: "依据课堂证据修改任务和反馈，把有效方案沉淀为可继续复用的教学资产。" },
  ];

  const cases = [
    {
      number: "01",
      label: "教师端 · 教学准备",
      title: "AI 辅助备课",
      summary: "把一节乐高或机器人课，从课题整理成一份能直接进入课堂的教学包。",
      problem: "课程准备涉及知识拆解、器材安排、分层任务和调试提示，重复整理耗时，也容易遗漏不同基础孩子的需要。",
      workflow: ["明确年龄、目标与器材", "让 AI 生成课程框架和分层任务", "教师试做、筛选与修订", "进入课堂后记录反馈"],
      aiDoes: ["整理课程框架与知识路径", "扩展不同难度的任务方案", "生成课堂提问与反馈初稿"],
      teacherDoes: ["确定学习目标与课堂边界", "亲自试做并筛选内容", "根据学生表现二次修订"],
      outputs: ["教学流程", "分层任务单", "课堂提问", "常见错误与调试提示"],
      impact: "减少重复准备，让教师把更多精力投入观察、陪伴和针对性指导。",
    },
    {
      number: "02",
      label: "教师端 · 项目复盘",
      title: "AI 辅助项目复盘",
      summary: "把搭建、编程、调试和展示过程，整理成孩子看得懂的成长记录。",
      problem: "项目课的过程分散在作品、照片和课堂观察里，家长容易只看到最后结果，孩子也缺少一次完整的复盘表达。",
      workflow: ["按固定框架记录目标与过程", "隐去姓名等可识别信息", "AI 辅助整理表达与建议", "教师核对后反馈给学生和家长"],
      aiDoes: ["归类观察记录与问题类型", "整理成长反馈的语言草稿", "生成下一步学习建议草案"],
      teacherDoes: ["提供真实观察和作品证据", "核对事实、语气与个体差异", "结合学生情况完成最终反馈"],
      outputs: ["项目成长记录", "下一步学习建议", "作品说明与展示提纲", "可继续迭代的任务"],
      impact: "让过程性成长被看见，让每个孩子获得更具体、更及时的反馈。",
    },
  ];

  return (
    <section id="ai-practice" className="ai-practice-section">
      <div className="section-shell">
        <header className="ai-practice-head">
          <div>
            <p className="section-kicker">AI 教学实践 · 为什么重要</p>
            <h2>
              把 AI 用进课堂，
              <br />
              <span>而不是停在概念里。</span>
            </h2>
          </div>
          <p>AI 正在改变教师准备课程、学生获得反馈和未来解决问题的方式。它不是多学一个软件，而是提升教学效率、学习质量与面向未来核心素养的重要能力。</p>
        </header>

        <nav className="ai-reading-nav" aria-label="AI 教学板块导读">
          <span>本板块导读</span>
          <a href="#ai-why"><b>01</b>为什么重要</a>
          <a href="#ai-offerings"><b>02</b>能提供什么</a>
          <a href="#ai-process"><b>03</b>如何落地</a>
          <a href="#ai-cases"><b>04</b>两个实践</a>
        </nav>

        <div id="ai-why" className="ai-importance-grid">
          {importance.map((item, index) => (
            <article key={item.audience} className="ai-importance-card">
              <div className="ai-importance-meta">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <small>{item.audience}</small>
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>

        <div id="ai-offerings" className="ai-practice-subhead">
          <div>
            <p className="section-kicker">我们能提供什么</p>
            <h3>三类可以直接落地的 AI 教学支持。</h3>
          </div>
          <p>不是泛泛地“教一个工具”，而是提供能够进入备课、课堂、作品和反馈环节的具体成果。</p>
        </div>

        <div className="ai-offerings-grid">
          {offerings.map((item) => (
            <article key={item.number} className="ai-offering-card">
              <div className="ai-offering-head">
                <span>{item.number}</span>
                <small>{item.audience}</small>
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <ul>
                {item.items.map((entry) => (
                  <li key={entry}>{entry}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div id="ai-process" className="ai-practice-subhead ai-process-subhead">
          <div>
            <p className="section-kicker">我们是如何做的</p>
            <h3>教师主导、AI 协作、课堂验证的完整闭环。</h3>
          </div>
          <p>AI 负责提高信息处理和方案生成效率，教师负责目标、判断、试做与最终反馈，课堂负责验证它是否真的有效。</p>
        </div>

        <ol className="ai-process-steps">
          {processSteps.map((step, index) => (
            <li key={step.title}>
              <b>{String(index + 1).padStart(2, "0")}</b>
              <h4>{step.title}</h4>
              <p>{step.desc}</p>
            </li>
          ))}
        </ol>

        <div id="ai-cases" className="ai-practice-subhead">
          <div>
            <p className="section-kicker">两个落地实践</p>
            <h3>AI 不只停留在理念层，而是进入真实教学流程。</h3>
          </div>
          <p>下面用两个具体案例，拆解 AI 承担什么、教师负责什么，以及最终能够产出什么。</p>
        </div>

        <div className="ai-cases-grid">
          {cases.map((item) => (
            <article key={item.number} className="ai-case-card">
              <div className="ai-principle-meta">
                <span>{item.number}</span>
                <small>{item.label}</small>
              </div>
              <div className="ai-case-title">
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </div>
              <div className="ai-case-detail">
                <div className="ai-case-problem">
                  <span>解决什么问题</span>
                  <p>{item.problem}</p>
                </div>
                <div className="ai-case-workflow">
                  <span>我的做法</span>
                  <ol>
                    {item.workflow.map((step, index) => (
                      <li key={step}>
                        <b>{String(index + 1).padStart(2, "0")}</b>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
              <div className="ai-role-grid">
                <div className="ai-role ai-role--ai">
                  <span>AI 可以承担</span>
                  <ul>
                    {item.aiDoes.map((task) => (
                      <li key={task}>{task}</li>
                    ))}
                  </ul>
                </div>
                <div className="ai-role ai-role--teacher">
                  <span>教师必须负责</span>
                  <ul>
                    {item.teacherDoes.map((task) => (
                      <li key={task}>{task}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="ai-case-output">
                <span>最终产出</span>
                <div>
                  {item.outputs.map((output) => (
                    <em key={output}>{output}</em>
                  ))}
                </div>
              </div>
              <div className="ai-case-impact">
                <span>教学价值</span>
                <p>{item.impact}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="ai-boundary-note">
          <span>我的两条底线</span>
          <div>
            <em>不把 AI 当答案</em>
            <em>不用 AI 替代陪伴</em>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection({ onSelectQr }) {
  const { ZoomIn } = HERO_ICONS;
  return (
    <section id="contact" className="contact-section">
      <div className="section-shell contact-shell">
        <div className="contact-copy">
          <p className="section-kicker">联系杨陶</p>
          <h2>预约课程，了解孩子的学习路径</h2>
          <p>想了解课程内容、课堂方式或孩子的学习安排，欢迎通过微信或抖音查看作品并预约沟通。</p>
          <div className="contact-intents" aria-label="可沟通事项">
            <span>课程咨询</span>
            <span>课堂了解</span>
            <span>学习规划</span>
          </div>
        </div>
        <div className="contact-grid">
          {CONTACT_ITEMS.map((item) => (
            <button key={item.testId} type="button" onClick={() => onSelectQr({ src: item.src, label: item.label })} className="contact-card" data-testid={item.testId}>
              <span className="section-kicker">{item.label}</span>
              <img src={item.src} alt={item.label} loading="lazy" decoding="async" />
              <strong>{item.sub}</strong>
              <span className="zoom-label">
                点击放大
                <ZoomIn className="icon-small" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function EvidenceSection() {
  const [showAllGallery, setShowAllGallery] = useState(false);
  const [showStory, setShowStory] = useState(true);
  const [activeStory, setActiveStory] = useState(0);
  const [storyPaused, setStoryPaused] = useState(false);
  const visibleGalleryItems = showAllGallery ? EVIDENCE_GALLERY_ITEMS : FEATURED_GALLERY_ITEMS;
  const activeStoryItem = STORY_GALLERY_IMAGES[activeStory];

  useEffect(() => {
    if (!showStory || storyPaused) return undefined;
    const timer = window.setTimeout(() => {
      setActiveStory((current) => (current + 1) % STORY_GALLERY_IMAGES.length);
    }, 3400);
    return () => window.clearTimeout(timer);
  }, [activeStory, showStory, storyPaused]);

  const showPreviousStory = () => {
    setActiveStory((current) => (current - 1 + STORY_GALLERY_IMAGES.length) % STORY_GALLERY_IMAGES.length);
  };

  const showNextStory = () => {
    setActiveStory((current) => (current + 1) % STORY_GALLERY_IMAGES.length);
  };

  return (
    <section id="evidence" className="evidence-section">
      <div className="section-shell evidence-shell">
        <div className="evidence-heading">
          <div className="evidence-copy">
            <p className="section-kicker">教学案例</p>
            <h2 className="evidence-title">
              成果<span>被看见</span>
            </h2>
          </div>
          <p className="evidence-brief">从课程方向到真实项目，再到课堂记录，用可展示的作品呈现学习过程与结果。</p>
        </div>

        <div className="evidence-stage">
          <article className="evidence-spotlight evidence-surface">
            <div className="evidence-spotlight-media">
              <img src="/media/restored/classroom-large-bricks.webp?v=20261228" alt="学员与齿轮传动小车作品" loading="lazy" decoding="async" />
              <div className="evidence-feature-title" data-testid="stats">课堂项目现场</div>
            </div>

            <div className="evidence-spotlight-copy">
              <p className="section-kicker">课堂项目</p>
              <h3>从兴趣到作品</h3>
              <p>课堂能参与，作品能展示，成长能被记录。</p>
              <div className="evidence-ribbon">
                <span>大颗粒</span>
                <span>小颗粒</span>
                <span>WeDo</span>
                <span>Scratch</span>
              </div>
            </div>
          </article>

          <aside className="evidence-side-notes">
            <div className="evidence-note evidence-note-outline evidence-focus-card evidence-surface">
              <div className="evidence-focus-head">
                <p className="section-kicker">课程方向</p>
                <span>AI 辅助示意图</span>
              </div>
              <div className="evidence-focus-grid">
                {FOCUS_COURSE_IMAGES.map((item) => (
                  <figure key={item.label} className="evidence-focus-item">
                    <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
                    <figcaption>{item.label}</figcaption>
                  </figure>
                ))}
              </div>
            </div>

            <div className="evidence-note evidence-note-solid evidence-surface">
              <div className="evidence-path-head">
                <p className="section-kicker">成长路径</p>
                <h3>从一次拼搭，到一件完整作品</h3>
              </div>
              <p className="evidence-path-intro">不追求一步到位，而是在三个清晰的阶段里，让孩子边做、边想、边表达。</p>
              <div className="evidence-timeline">
                <div className="evidence-timeline-item">
                  <b>01</b>
                  <div className="evidence-timeline-copy">
                    <h4>动手拼搭</h4>
                    <p>认识结构与连接，把脑海里的想法搭出来。</p>
                  </div>
                </div>
                <div className="evidence-timeline-item">
                  <b>02</b>
                  <div className="evidence-timeline-copy">
                    <h4>理解编程</h4>
                    <p>用指令控制动作，让作品按自己的想法动起来。</p>
                  </div>
                </div>
                <div className="evidence-timeline-item">
                  <b>03</b>
                  <div className="evidence-timeline-copy">
                    <h4>完成作品</h4>
                    <p>反复调试、勇敢展示，把过程讲成自己的故事。</p>
                  </div>
                </div>
              </div>
              <div className="evidence-path-outcome">
                <span>看得见的成长</span>
                <div className="evidence-path-tags">
                  <span>结构思维</span>
                  <span>编程逻辑</span>
                  <span>表达能力</span>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <div className="evidence-columns">
          <article id="achievements" className="evidence-story evidence-surface">
            <div className="evidence-story-head">
              <p className="section-kicker">学员项目 · 智能家居</p>
              <h3>智能家居</h3>
            </div>
            <p className="evidence-story-summary">围绕传感器、执行器与程序控制，完成一个能感知、能联动、也能公开展示的智能小屋。</p>
            <div className="evidence-story-grid">
              {FEATURE_COURSE_IMAGES.map((item, index) => (
                <article key={item.src} className={`evidence-story-card evidence-story-card-photo ${item.featured ? "is-featured" : ""}`} data-testid={`achievement-${index}`}>
                  <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
                  <div className="evidence-story-card-caption">
                    <span>{item.num}</span>
                    <h4>{item.title}</h4>
                  </div>
                </article>
              ))}
            </div>
          </article>

          <article id="certifications" className="evidence-certifications evidence-surface">
            <div className="evidence-story-head">
              <p className="section-kicker">学员项目 · 服务三轮车</p>
              <h3>服务三轮车</h3>
            </div>
            <p className="evidence-story-summary">从结构搭建、动力控制到任务测试，经历一次完整的工程设计、调试与迭代。</p>
            <div className="evidence-cert-stack">
              {ROBOT_PROJECT_IMAGES.map((item, index) => (
                <article key={item.src} className="evidence-cert-photo" data-testid={`cert-${index}`}>
                  <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
                  <div className="evidence-cert-photo-caption">
                    <span>{item.num}</span>
                    <h4>{item.title}</h4>
                  </div>
                </article>
              ))}
            </div>
          </article>
        </div>

        <div className="evidence-gallery-heading">
          <div>
            <p className="section-kicker">学员作品</p>
            <h3>课堂展示</h3>
          </div>
          <div className="evidence-gallery-aside">
            <p>{showAllGallery ? "22 张学员作品记录" : "6 张精选作品记录 · 默认聚焦作品与过程"}</p>
            <button
              type="button"
              className="gallery-toggle"
              aria-expanded={showAllGallery}
              onClick={() => setShowAllGallery((current) => !current)}
            >
              {showAllGallery ? "收起更多作品" : "查看全部 22 张作品"}
              <span aria-hidden="true">{showAllGallery ? "↑" : "↓"}</span>
            </button>
          </div>
        </div>

        <div className="evidence-circular-gallery" data-testid="yt-photo-wall">
          <div className="evidence-photo-grid">
            {visibleGalleryItems.map((item, index) => (
              <figure key={item.image} className="evidence-photo-card">
                <img src={item.image} alt={item.title} loading={index < 4 ? "eager" : "lazy"} decoding="async" />
                <figcaption>
                  <span>{item.number}</span>
                  <strong>{item.title}</strong>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <section className="story-triptych" data-testid="story-banner" aria-label="教学故事">
          <header className="story-triptych-head">
            <div>
              <p className="section-kicker">活动纪实</p>
              <h3>一起庆祝，一起长大</h3>
            </div>
            <div className="story-triptych-aside">
              <p>生日会、节日活动与亲子陪伴，记录课堂之外同样珍贵的成长瞬间。</p>
              <button
                type="button"
                className="gallery-toggle gallery-toggle--story"
                aria-expanded={showStory}
                onClick={() => setShowStory((current) => !current)}
              >
                {showStory ? "收起活动纪实" : "展开活动纪实（15 张）"}
                <span aria-hidden="true">{showStory ? "↑" : "↓"}</span>
              </button>
            </div>
          </header>
          {showStory ? (
            <div
              className="story-orbit"
              data-testid="story-track"
              onPointerEnter={() => setStoryPaused(true)}
              onPointerLeave={() => setStoryPaused(false)}
            >
              <div
                className="story-orbit__ring"
                style={{ "--story-angle": `${activeStory * -24}deg` }}
              >
                {[-1, 0, 1].map((row) =>
                  Array.from({ length: 30 }, (_, column) => {
                    const realIndex = column % 2 === 0 ? column / 2 : (column + 1) / 2;
                    const itemIndex = realIndex % STORY_GALLERY_IMAGES.length;
                    const item = STORY_GALLERY_IMAGES[itemIndex];
                    const accessible = row === 0 && column % 2 === 0;
                    return (
                      <figure
                        key={`${row}-${column}`}
                        className="story-orbit-card"
                        style={{
                          "--orbit-angle": `${column * 12}deg`,
                          "--orbit-negative": `${column * -12}deg`,
                          "--orbit-radius": `${-(540 - row * 230)}px`,
                        }}
                        data-testid={accessible ? `story-card-${itemIndex}` : undefined}
                        aria-hidden={!accessible ? "true" : undefined}
                        onClick={() => setActiveStory(itemIndex)}
                      >
                        <img
                          src={item.src}
                          alt={accessible ? item.label : ""}
                          loading="lazy"
                          decoding="async"
                        />
                      </figure>
                    );
                  })
                ).flat()}
              </div>

              <div className="story-orbit__pool" aria-live="polite">
                <span>活动纪实</span>
                <strong>{String(activeStory + 1).padStart(2, "0")}</strong>
                <p>{activeStoryItem.label}</p>
                <small>共 15 张成长瞬间</small>
              </div>

              <div className="story-orbit__controls">
                <button type="button" aria-label="上一张活动照片" onClick={showPreviousStory}>←</button>
                <span>{activeStoryItem.label}</span>
                <button type="button" aria-label="下一张活动照片" onClick={showNextStory}>→</button>
              </div>
            </div>
          ) : null}
        </section>
      </div>
    </section>
  );
}

function ProjectShowcaseSection() {
  const highlights = [
    {
      title: "游戏化学习",
      desc: "25 款互动小游戏，覆盖闯关、动作、休闲、益智和竞速五类玩法，把听单词、认表达和闯关答题变成主动练习。",
    },
    {
      title: "教材词库",
      desc: "内置 238 本教材、26,690 条教材词目，可按教材与单元灵活选择，让游戏练习与日常学习内容保持连接。",
    },
    {
      title: "零门槛体验",
      desc: "无需注册、无需登录、不限学习时长，打开页面就能直接开始一局，降低孩子尝试与反复练习的门槛。",
    },
    {
      title: "学习记录",
      desc: "学习进度保存在本机，支持导出备份，不依赖账号体系，也能留存孩子的练习轨迹与成长记录。",
    },
  ];

  return (
    <section id="projects" className="project-showcase-section">
      <div className="section-shell">
        <header className="project-showcase-head">
          <div>
            <p className="section-kicker">参与研发项目 / Project</p>
            <h2>
              乐享英语，
              <br />
              <span>把英语学习做成游戏。</span>
            </h2>
          </div>
          <p>这是我参与研发的少儿英语互动学习平台，让孩子在愿意主动打开的游戏里听单词、认表达、闯关答题，也让英语练习变得持续、可见、有反馈。</p>
        </header>

        <a
          className="project-poster"
          href="https://eng.codebn.cn/"
          target="_blank"
          rel="noreferrer noopener"
          aria-label="访问我参与研发的乐享英语学习平台"
        >
          <img
            src="/media/projects/lexiang-english-poster.webp"
            alt="乐享英语参与研发项目海报：25 款互动英语小游戏、238 本教材、26690 条教材词目，免登录不限时"
            loading="lazy"
            decoding="async"
          />
          <span className="project-poster__open">访问乐享英语 <b>↗</b></span>
        </a>

        <div className="project-showcase-info">
          <div className="project-showcase-intro">
            <p className="section-kicker">项目说明</p>
            <h3>参与研发的少儿英语游戏化学习平台</h3>
            <p>乐享英语是乐启享机器人的少儿英语游戏化学习项目，也是我参与研发的作品。项目围绕“边玩边学”构建产品体验，把词汇输入、听读辨认和闯关答题融入完整游戏机制，孩子可以在不同玩法中反复接触英语表达，保持练习兴趣。</p>
            <p>平台同时提供教材词库、免登录即玩和本地学习记录，让英语练习更轻松，也让家长能够看见孩子的学习过程。</p>
            <a href="https://eng.codebn.cn/" target="_blank" rel="noreferrer noopener">
              eng.codebn.cn
              <span>打开就能玩 ↗</span>
            </a>
          </div>

          <div className="project-highlight-grid">
            {highlights.map((item, index) => (
              <article key={item.title} className="project-highlight-card">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  const [selectedQr, setSelectedQr] = useState(null);

  return (
    <main className="site-page">
      <SectionNav />
      <Header />
      {selectedQr ? <QrModal src={selectedQr.src} label={selectedQr.label} onClose={() => setSelectedQr(null)} /> : null}
      <HeroSection />
      <AboutSection />
      <MarqueeStrip />
      <CourseDetailSection />
      <AiPracticeSection />
      <EvidenceSection />
      <ProjectShowcaseSection />
      <ContactSection onSelectQr={setSelectedQr} />
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} 杨陶 / 乐启享机器人教学主管 / 保留所有权利</span>
      </footer>
    </main>
  );
}

export default function App() {
  return (
    <div className="dark min-h-[100dvh] bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <HomePage />
    </div>
  );
}
