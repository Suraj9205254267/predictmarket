import { prisma } from "@/lib/prisma";
import { AdminPanel } from "@/components/admin/admin-panel";

export default async function AdminPage() {
  const [config, sources, dataSources, users] = await Promise.all([
    prisma.appConfig.findUnique({ where: { id: "singleton" } }),
    prisma.newsSource.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.dataSource.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.user.findMany({ select: { id: true, email: true, role: true, createdAt: true } })
  ]);

  return <AdminPanel config={config} sources={sources} dataSources={dataSources} users={users} />;
}
