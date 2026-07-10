import type { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { AdminShell } from "@/components/admin/AdminShell";
import { getMockImportHistory } from "@/lib/admin-products";
import type { ImportJob } from "@/lib/contracts/product-import";

type ImportHistoryPageProps = {
  jobs: ImportJob[];
};

export default function ImportHistoryPage({ jobs }: ImportHistoryPageProps) {
  return (
    <AdminShell title="Import history" description="Track success and failure rows for product import jobs before connecting background workers.">
      <div className="admin-table" role="table" aria-label="Import history">
        {jobs.map((job) => (
          <article className="admin-table__row" key={job.id}>
            <div>
              <span className="section-label">{job.status}</span>
              <h2>{job.id}</h2>
              <p>{job.sourceUrl}</p>
              <p>{job.warnings.length ? `${job.warnings.length} warnings` : "No warnings"}</p>
            </div>
          </article>
        ))}
      </div>
    </AdminShell>
  );
}

export const getStaticProps: GetStaticProps<ImportHistoryPageProps> = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"])),
    jobs: getMockImportHistory()
  }
});
