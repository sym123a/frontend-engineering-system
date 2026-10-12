import { PageTitle } from "@/shared/ui";
import { env } from "@/shared/config";

export function HomePage() {
  return (
    <main className="home-page">
      <PageTitle title="首页" subtitle="工程管理实战" />
      <p>Path alias is working.</p>
      <dl style={{ border: "5px double #f7c6c6", padding: "10px" }}>
        <dt>环境变量信息</dt>
        <dd>{env.appEnv}</dd>
        <dt>API Base URL</dt>
        <dd>{env.apiBaseUrl}</dd>
        <dt>Mock Enabled</dt>
        <dd>{env.enableMock ? "yes" : "no"}</dd>
      </dl>
    </main>
  );
}
