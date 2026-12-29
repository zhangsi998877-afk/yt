import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { vi } from "vitest";

import App from "../../src/App.jsx";

describe("Yang Tao teaching profile", () => {
  test("renders the refreshed sections and capsule navigation", () => {
    render(<App />);

    expect(screen.getByTestId("hero-background")).toBeInTheDocument();
    expect(screen.getByTestId("hero-type-lines")).toHaveTextContent("跟杨陶一起");
    expect(screen.getByTestId("btn-scroll").tagName).toBe("BUTTON");

    for (const id of ["hero", "marquee", "about", "courses", "ai-practice", "evidence", "projects", "contact"]) {
      expect(document.getElementById(id)).toBeInTheDocument();
    }
    expect(document.querySelector("#hero .core-hero__courses")).not.toBeInTheDocument();
    expect(document.querySelector("#courses .core-hero__courses")).toBeInTheDocument();
    expect([...document.querySelectorAll("main > section")].slice(0, 2).map((section) => section.id)).toEqual([
      "hero",
      "about",
    ]);

    const nav = screen.getByRole("navigation", { name: "Page navigation" });
    expect(within(nav).getAllByRole("button").map((button) => button.textContent.trim())).toEqual([
      "首页",
      "人物",
      "课程",
      "AI 教学",
      "成果",
      "研发",
      "联系",
    ]);
  });

  test("presents the current role and teaching subjects", () => {
    render(<App />);

    expect(screen.getAllByText("杨陶 · 乐启享机器人教学主管").length).toBeGreaterThan(0);
    expect(screen.getByTestId("hero-type-lines")).toHaveTextContent("跟杨陶一起把好奇心搭成作品");
    expect(screen.getByText(/我是杨陶，现在主要带乐高搭建、机器人编程、Scratch 编程与 AI 教学/)).toBeInTheDocument();
    expect(screen.getByText("22 件")).toBeInTheDocument();
    expect(screen.getByText("课堂作品持续记录")).toBeInTheDocument();
    expect(screen.getByText("2 类")).toBeInTheDocument();
    expect(screen.getByText("AI 备课与项目复盘实践")).toBeInTheDocument();
    const courseSection = document.getElementById("courses");
    expect(within(courseSection).getAllByRole("button", { name: /乐高搭建/ })).toHaveLength(1);
    expect(within(courseSection).getByRole("button", { name: /机器人编程/ })).toBeInTheDocument();
    expect(within(courseSection).getByRole("button", { name: /Scratch 编程/ })).toBeInTheDocument();
    expect(within(courseSection).getByRole("button", { name: /AI 教学/ })).toBeInTheDocument();
    expect(within(courseSection).getByRole("heading", { name: "乐高搭建" })).toBeInTheDocument();
    expect(within(courseSection).getByRole("heading", { name: "机器人编程" })).toBeInTheDocument();
    expect(within(courseSection).getByRole("heading", { name: "Scratch 编程" })).toBeInTheDocument();
    expect(within(courseSection).getByRole("heading", { name: "AI 教学" })).toBeInTheDocument();
    expect(document.querySelector('img[src="/media/courses/lego-building.webp"]')).toBeInTheDocument();
    expect(document.querySelector('img[src="/media/courses/robot-programming.webp"]')).toBeInTheDocument();
    expect(document.querySelector('img[src="/media/courses/scratch-coding.webp"]')).toBeInTheDocument();
    expect(document.querySelector('img[src="/media/courses/ai-teaching.webp"]')).toBeInTheDocument();
    expect(screen.getByText(/我是杨陶，乐启享机器人教学主管/)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "AI 辅助备课" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "AI 辅助项目复盘" })).toBeInTheDocument();
    const aiReadingNav = screen.getByRole("navigation", { name: "AI 教学板块导读" });
    expect(within(aiReadingNav).getByRole("link", { name: /为什么重要/ })).toHaveAttribute("href", "#ai-why");
    expect(within(aiReadingNav).getByRole("link", { name: /能提供什么/ })).toHaveAttribute("href", "#ai-offerings");
    expect(within(aiReadingNav).getByRole("link", { name: /如何落地/ })).toHaveAttribute("href", "#ai-process");
    expect(within(aiReadingNav).getByRole("link", { name: /两个实践/ })).toHaveAttribute("href", "#ai-cases");
    expect(screen.getByRole("heading", { name: "把时间还给教学判断" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "让表达与反馈更及时" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "把 AI 素养变成基本功" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "三类可以直接落地的 AI 教学支持。" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "可执行的教学包" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "看得懂的成长反馈" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "真实的 AI 创作体验" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "教师主导、AI 协作、课堂验证的完整闭环。" })).toBeInTheDocument();
    expect(screen.getByText("先定目标")).toBeInTheDocument();
    expect(screen.getByText("教师试做")).toBeInTheDocument();
    expect(screen.getByText("复盘迭代")).toBeInTheDocument();
    expect(screen.getByText("AI 不只停留在理念层，而是进入真实教学流程。")).toBeInTheDocument();
    expect(screen.getAllByText("AI 可以承担")).toHaveLength(2);
    expect(screen.getAllByText("常见错误与调试提示").length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText("项目成长记录")).toBeInTheDocument();
    expect(screen.queryByText("不泄露学生隐私")).not.toBeInTheDocument();
    expect(screen.getByText("我的两条底线")).toBeInTheDocument();
    expect(screen.getByText(/完成一个能感知、能联动、也能公开展示的智能小屋/)).toBeInTheDocument();
    expect(screen.getByText(/经历一次完整的工程设计、调试与迭代/)).toBeInTheDocument();
    const projectSection = document.getElementById("projects");
    expect(within(projectSection).getByRole("heading", { name: /乐享英语/ })).toBeInTheDocument();
    expect(within(projectSection).getByText("参与研发项目 / Project")).toBeInTheDocument();
    expect(within(projectSection).getByRole("heading", { name: "参与研发的少儿英语游戏化学习平台" })).toBeInTheDocument();
    expect(within(projectSection).queryByText(/自主研发/)).not.toBeInTheDocument();
    expect(within(projectSection).getByAltText(/乐享英语参与研发项目海报/)).toHaveAttribute(
      "src",
      "/media/projects/lexiang-english-poster.webp",
    );
    expect(within(projectSection).getByRole("heading", { name: "游戏化学习" })).toBeInTheDocument();
    expect(within(projectSection).getByRole("link", { name: "访问我参与研发的乐享英语学习平台" })).toHaveAttribute(
      "href",
      "https://eng.codebn.cn/",
    );
    expect(screen.getByRole("heading", { name: "预约课程，了解孩子的学习路径" })).toBeInTheDocument();
    expect(screen.queryByText(/合作/)).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "从一次拼搭，到一件完整作品" })).toBeInTheDocument();
    expect(screen.getByText("反复调试、勇敢展示，把过程讲成自己的故事。")).toBeInTheDocument();
    expect(screen.getAllByText("结构思维").length).toBeGreaterThan(0);
    expect(screen.getByText("AI 辅助示意图")).toBeInTheDocument();
    const focusGrid = document.querySelector(".evidence-focus-grid");
    const focusImages = within(focusGrid).getAllByRole("img");
    expect(focusImages).toHaveLength(4);
    expect(focusImages.map((image) => image.getAttribute("src"))).toEqual([
      "/media/focus/focus-large-bricks.webp",
      "/media/focus/focus-small-bricks.webp",
      "/media/focus/focus-wedo.webp",
      "/media/focus/focus-scratch.webp",
    ]);
    for (const label of ["大颗粒", "小颗粒", "WeDo", "Scratch"]) {
      expect(within(focusGrid).getByText(label)).toBeInTheDocument();
    }
  });

  test("uses the original teaching-project image for the cinematic hero", () => {
    render(<App />);

    const heroBackground = screen.getByTestId("hero-background");
    expect(heroBackground.querySelector("img")).toHaveAttribute("src", "/media/feature-course-house.webp");
    expect(document.querySelector(".about-project-frame img")).toHaveAttribute("src", "/media/yang.webp?v=20261228");
    expect(document.querySelector(".about-lifestyle-frame")).not.toBeInTheDocument();
    expect(screen.queryByAltText("杨陶老师户外生活照")).not.toBeInTheDocument();
  });

  test("scrolls to sections from the capsule navigation", () => {
    render(<App />);

    const contact = document.getElementById("contact");
    const scrollSpy = vi.spyOn(contact, "scrollIntoView");

    fireEvent.click(screen.getByRole("button", { name: "联系" }));

    expect(scrollSpy).toHaveBeenCalledWith({ behavior: "smooth" });
  });

  test("scrolls from the hero to the course section inside the same page", () => {
    render(<App />);

    const courses = document.getElementById("courses");
    const scrollSpy = vi.spyOn(courses, "scrollIntoView");

    fireEvent.click(screen.getByTestId("btn-scroll"));

    expect(scrollSpy).toHaveBeenCalledWith({ behavior: "smooth" });
    expect(window.location.pathname).toBe("/");
  });

  test("opens and closes the contact QR modal", async () => {
    render(<App />);

    expect(within(screen.getByTestId("contact-douyin")).getByRole("img")).toHaveAttribute(
      "src",
      "/qr-douyin.jpg?v=20261228-02",
    );
    fireEvent.click(screen.getByTestId("contact-wechat"));

    expect(screen.getByText("长按或扫码查看")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "关闭" }));

    await waitFor(() => {
      expect(screen.queryByText("长按或扫码查看")).not.toBeInTheDocument();
    });
  });
});
