import React from "react";
import { adminDashboardStyles as s } from "../assets/dummyStyles";
import {
  Activity,
  AlertTriangle,
  ShieldEllipsis,
  UserRound,
} from "lucide-react";
import { useLibrary } from "../shared/LibraryContext";
import { Link } from "react-router-dom"

const icons = [UserRound, Activity, ShieldEllipsis, AlertTriangle];

const AdminDashBoardPage = () => {
  const { adminStats, studentSummaries } = useLibrary();

  // console.log(studentsSummaries)
  const overdueStudents = studentSummaries.filter(
    (student) => student.status === "Overdue",
  );

  const attentionRecords = overdueStudents
    .map((student) => {
      const topOverdueRecord = student.activeBooks
        .filter((record) => record.liveStatus === "Overdue")
        .sort((first, second) => second.liveFine - first.liveFine)[0];

      if (!topOverdueRecord) {
        return null;
      }

      return {
        studentName: student.name,
        studentId: student.studentId,
        email: student.email,
        department: student.department,
        totalFine: student.totalFine,
        borrowedCount: student.borrowedCount,
        ...topOverdueRecord,
      };
    })
    .filter(Boolean)
    .sort((first, second) => second.totalFine - first.totalFine)
    .slice(0, 10);

  return (
    <div className={s.container}>
      <section className={s.heroSection}>
        <div className={s.heroInner}>
          <div>
            <span className={s.badge}>College administration workspace</span>
            <h1 className={s.heading}>
              Manage issued books, students records , returns, overdue status,
              and fines.
            </h1>
            <p className={s.heroParagraph}>
              The admin area now focuses on visual trend graphs while keeping
              the existing admin workflow unchanges.
            </p>
          </div>
        </div>
      </section>

      <section className={s.statsGrid}>
        {adminStats.map((item, index) => {
          const Icon = icons[index];

          return (
            <article key={item.label} className={s.statCard}>
              <span className={s.statIcon}>
                <Icon size={20} />
              </span>
              <p className={s.statLabel}>{item.label}</p>
              <p className={s.statValue}>{item.value}</p>
              <p className={s.statNote}>{item.notes}</p>
            </article>
          );
        })}
      </section>

      <section className={s.overdueSection}>
  <div className={s.overdueHeader}>
    <div>
      <h2 className={s.overdueTitle}>
        Overdue Attention List
      </h2>

      <p className={s.overdueSubtitle}>
        Top 4 overdue students ranked by total imposed fine,
        with highest fine shown first.
      </p>

      <span className={s.alertIcon}>
        <AlertTriangle size={20} />
      </span>
    </div>
  </div>

  <div className={s.overdueGrid}>
    {attentionRecords.length > 0 ? (
      attentionRecords.slice(0, 4).map((record, index) => (
        <div
          key={`${record.email}-${record.id || index}`}
          className={s.overdueCard}
        >
          {index === 0 && (
            <span className={s.mostFineBadge}>
              Most Fine Imposed
            </span>
          )}

          <div className={s.overdueCardInner}>
            <div>
              <p className={s.studentName}>
                {record.studentName}
              </p>

              <p className={s.studentDetails}>
                {record.studentId ?? "Not assigned"} | {record.email}
              </p>

              <p className={s.studentFine}>
                Rs. {record.totalFine ?? 0}
              </p>
            </div>

            <div className={s.highestFineBookContainer}>
              <p className={s.highestFineLabel}>
                Highest Fine Book
              </p>

              <p className={s.highestFineTitle}>
                {record.title ?? "Unknown Book"}
              </p>
            </div>
          </div>

          <div className={s.detailsGrid}>
            <div className={s.detailItem}>
              Department: {record.department ?? "General"}
            </div>

            <div className={s.detailItem}>
              Book Code: {record.bookCode ?? "N/A"}
            </div>

            <div className={s.detailItem}>
              Highest Book Fine: Rs. {record.liveFine ?? 0}
            </div>
          </div>
        </div>
      ))
    ) : (
      <div className={s.emptyState}>
        No Overdue Books need urgent attention right now.
      </div>
    )}
  </div>

  {attentionRecords.length ? (
    <div className={s.viewMoreContainer}>
      <Link to='/admin/users?status=Overdue&sort=high-to-low'
      className={s.viewMoreLink}>
      View More
      </Link>
    </div>
  ): null}
</section>
    </div>
  );
};

export default AdminDashBoardPage;
