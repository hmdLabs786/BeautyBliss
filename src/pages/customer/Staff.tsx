import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import { useBeautyBliss } from '../../context/BeautyBlissContext';
import type { DayOfWeek, Staff as StaffType } from '../../types';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { formatTime12h } from '../../utils/formatters';

const DAY_NAMES: Record<DayOfWeek, string> = {
  0: 'Sun',
  1: 'Mon',
  2: 'Tue',
  3: 'Wed',
  4: 'Thu',
  5: 'Fri',
  6: 'Sat',
};

function summarizeSchedule(schedule: StaffType['schedule']): string {
  const days: DayOfWeek[] = [1, 2, 3, 4, 5, 6, 0];
  const openDays = days.filter((d) => schedule[d]?.isOpen);
  const offDays = days.filter((d) => !schedule[d]?.isOpen);

  if (openDays.length === 0) return 'Currently on leave';

  const firstOpen = schedule[openDays[0]];
  const openRange = `${DAY_NAMES[openDays[0]]}–${DAY_NAMES[openDays[openDays.length - 1]]}, ${formatTime12h(firstOpen.startTime)} – ${formatTime12h(firstOpen.endTime)}`;
  const offText =
    offDays.length > 0 ? ` · ${offDays.map((d) => DAY_NAMES[d]).join(', ')} Off` : '';

  return `${openRange}${offText}`;
}

export const Staff: React.FC = () => {
  const { staff, services } = useBeautyBliss();
  const activeStaff = staff.filter((m) => m.isActive);

  return (
    <PageWrapper>
      <div className="border-b border-border-subtle pb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent-subtle">
          Our Artisans
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold text-text-primary sm:text-5xl">
          Meet the Specialists
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-text-muted">
          Each BeautyBliss specialist brings years of editorial, clinical, or holistic mastery to
          every private appointment.
        </p>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {activeStaff.map((member) => {
          const memberServices = services.filter(
            (s) => s.isActive && member.serviceIds.includes(s.id),
          );

          return (
            <div
              key={member.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-border-subtle bg-white/70 p-6 sm:flex-row sm:gap-6"
            >
              <div className="aspect-square w-full shrink-0 overflow-hidden rounded-2xl bg-bg-secondary sm:w-44">
                <EditorialImage
                  src={member.avatarUrl}
                  alt={member.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-5 flex flex-1 flex-col sm:mt-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-editorial text-2xl font-semibold text-text-primary">
                    {member.name}
                  </h2>
                  <Badge variant="gold">{member.experienceYears} yrs exp</Badge>
                </div>
                <p className="text-xs font-medium text-accent-primary-hover">{member.role}</p>

                <p className="mt-3 text-xs leading-relaxed text-text-muted">{member.bio}</p>

                <div className="mt-4 flex items-center gap-2 text-[11px] text-text-muted">
                  <Calendar className="h-3.5 w-3.5 shrink-0 text-accent-subtle" />
                  <span>{summarizeSchedule(member.schedule)}</span>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {member.specialties.map((spec) => (
                    <Badge key={spec} variant="default" className="text-[10px]">
                      {spec}
                    </Badge>
                  ))}
                </div>

                {memberServices.length > 0 && (
                  <div className="mt-4 border-t border-border-subtle pt-3">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-text-muted">
                      Performed Treatments
                    </p>
                    <p className="mt-1 text-xs text-text-primary">
                      {memberServices.map((s) => s.name).join(' · ')}
                    </p>
                  </div>
                )}

                <div className="mt-5">
                  <Link to={`/book?staffId=${member.id}`}>
                    <Button size="sm">Book with {member.name.split(' ')[0]}</Button>
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </PageWrapper>
  );
};
