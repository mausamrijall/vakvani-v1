import { blogPosts } from "@/data/content";
import CodeBlock from "./ui/CodeBlock";

const delays = [".2s", ".4s", ".6s"];

const blogSnippets: Record<string, { title: string; badge: string; lines: string[] }> = {
  Workplace: {
    title: "workplace.ts",
    badge: "TS",
    lines: [
      "// protect deep work",
      "const week = schedule({",
      '  focusBlocks: ["09:00", "11:30"],',
      "  deepWork: true,",
      "});",
      "optimize(week);",
    ],
  },
  Coding: {
    title: "routine.ts",
    badge: "TS",
    lines: [
      "export function improveRoutine() {",
      "  const tasks = pullDailyTasks();",
      "  return sortByImpact(tasks);",
      "}",
    ],
  },
  Technology: {
    title: "ladder.yaml",
    badge: "YML",
    lines: [
      "# learning ladder",
      "meta:",
      '  goal: "1% better every day"',
      "steps:",
      "  - review notes",
      "  - ship one small fix",
      "  - reflect & log",
    ],
  },
};

export default function Blog() {
  return (
    <section className="blog-section section-padding fix" id="blog">
      <div className="container">
        <div className="blog-wrapper style1">
          <div className="section-title text-center mxw-685 mx-auto">
            <div className="subtitle wow fadeInUp" data-wow-delay=".2s">
              Our Blog <img src="/assets/images/icon/fireIcon.svg" alt="icon" />
            </div>
            <h2 className="title wow fadeInUp" data-wow-delay=".4s">
              Recent Articles And Latest Blog
            </h2>
          </div>

          <div className="row gy-5">
            {blogPosts.map((post, index) => (
              <div key={post.title} className="col-xl-4 col-md-6">
                <div
                  className="blog-card style1 wow fadeInUp"
                  data-wow-delay={delays[index]}
                >
                  <div className="thumb blog-thumb-code">
                    <CodeBlock
                      title={blogSnippets[post.tag]?.title ?? "post.md"}
                      badge={blogSnippets[post.tag]?.badge ?? "MD"}
                      lines={blogSnippets[post.tag]?.lines ?? ["# " + post.title]}
                    />
                  </div>
                  <div className="body">
                    <div className="tag-meta">
                      <img src="/assets/images/icon/FolderIcon.svg" alt="icon" />
                      {post.tag}
                    </div>
                    <h3>
                      <a href="#">{post.title}</a>
                    </h3>
                    <div className="blog-meta">
                      <div className="item child1">
                        <span className="icon">
                          <img src="/assets/images/icon/userIcon.svg" alt="icon" />
                        </span>
                        <span className="text">By Admin</span>
                      </div>
                      <div className="item">
                        <span className="icon">
                          <img src="/assets/images/icon/calendar.svg" alt="icon" />
                        </span>
                        <span className="text">{post.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
