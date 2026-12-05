import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import { useBeautyBliss } from '../../context/BeautyBlissContext';
import type { DayOfWeek, Staff as StaffType } from '../../types';
import { Badge } from '../../components/ui/Badge';
import { EditorialImage } from '../../components/ui/EditorialImage';
import { StaggerReveal, Tilt3DCard } from '../../components/ui/MotionPrimitives';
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
    <div className="bg-alabaster-glow min-h-screen pb-20">
      {/* Dark Aurelia Header */}
      <section className="bg-[#0D0A0C] py-14 text-bg-primary">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <p className="font-syne text-[11px] font-bold uppercase tracking-[0.26em] text-accent-subtle">
            The Artisans
          </p>
          <h1 className="mt-2 font-editorial text-5xl text-bg-primary sm:text-6xl">
            Master <span className="italic text-aurelia-gold">Specialists</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-bg-primary/70">
            Each BeautyBliss specialist brings years of editorial, clinical, or holistic mastery
            to every private appointment.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 sm:px-6 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {activeStaff.map((member, idx) => {
            const memberServices = services.filter(
              (s) => s.isActive && member.serviceIds.includes(s.id),
            );

            return (
              <StaggerReveal key={member.id} delay={(idx % 2) * 0.08}>
                <Tilt3DCard className="glass-light flex h-full flex-col overflow-hidden rounded-3xl p-5 lg:flex-row lg:gap-6">
                  <div className="relative aspect-[3/4] w-full shrink-0 overflow-hidden rounded-2xl bg-bg-secondary lg:w-48">
                    <EditorialImage
                      src={member.avatarUrl}
                      alt={member.name}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-[#0D0A0C]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-accent-subtle">
                      {member.experienceYears} yrs exp
                    </span>
                  </div>

                  <div className="mt-5 flex flex-1 flex-col lg:mt-0">
                    <h2 className="font-editorial text-3xl text-text-primary">{member.name}</h2>
                    <p className="text-xs font-semibold text-accent-primary">{member.role}</p>

                    <p className="mt-3 text-xs leading-relaxed text-text-muted">{member.bio}</p>

                    <div className="mt-4 flex items-center gap-2 text-[11px] text-text-muted">
                      <Calendar className="h-3.5 w-3.5 shrink-0 text-accent-primary" />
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
                        <p className="font-syne text-[10px] font-bold uppercase tracking-wider text-text-muted">
                          Performed Treatments
                        </p>
                        <p className="mt-1 text-xs text-text-primary">
                          {memberServices.map((s) => s.name).join(' · ')}
                        </p>
                      </div>
                    )}

                    <div className="mt-5">
                      <Link
                        to={`/book?staffId=${member.id}`}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#0D0A0C] px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-bg-primary hover:bg-accent-primary transition-colors"
                      >
                        Book with {member.name.split(' ')[0]}
                      </Link>
                    </div>
                  </div>
                </Tilt3DCard>
              </StaggerReveal>
            );
          })}
        </div>
      </div>
    </div>
  );
};
