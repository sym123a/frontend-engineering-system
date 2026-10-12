import { PageTitle } from "@/shared/ui";
import { Link, useSearchParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { getUsers } from "@/entities/user/api";
import type { UserListScenario } from "@/entities/user";

function readScenario(value: string | null): UserListScenario {
  if (value === "empty" || value === "error") return value;
  return "success";
}

export function UserListPage() {
  const [searchParams] = useSearchParams();
  const scenario = readScenario(searchParams.get("scenarios"));

  const usersQuery = useQuery({
    queryKey: ["users", scenario],
    queryFn: () => getUsers(scenario),
    retry: false,
  });

  return (
    <main>
      <PageTitle title="用户" subtitle="Users are loaded through the shared request layer." />
      <nav aria-label="User list scenarios">
        <Link to="/users">成功</Link> <Link to="/users?scenarios=empty">数据为空</Link>{" "}
        <Link to="/users?scenarios=error">错误</Link>
      </nav>
      {usersQuery.isPending ? <p>加载用户列表中...</p> : null}
      {usersQuery.isError ? (
        <section>
          <p>加载用户列表失败</p>
          <button type="button" onClick={() => usersQuery.refetch()}>
            重试
          </button>
        </section>
      ) : null}
      {usersQuery.isSuccess && usersQuery.data.length === 0 ? (
        <p>未找到相关用户</p>
      ) : (
        <ul>
          {usersQuery.data?.map((user) => (
            <li key={user.id}>
              <strong>{user.name}</strong>-{user.email}-{user.role}-{" "}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
