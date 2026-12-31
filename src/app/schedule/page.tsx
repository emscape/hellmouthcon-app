import type { Metadata } from 'next';
import { events } from '@/data/events';
import { rooms } from '@/data/rooms';
import ScheduleView from '@/components/schedule/ScheduleView';

export const metadata: Metadata = {
  title: 'Schedule — HellmouthCon 2027',
  description: 'The HellmouthCon 2027 schedule is not yet announced. The previous (2025) schedule is shown for reference.',
};

export default function SchedulePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="font-display text-3xl text-[var(--color-hellmouth-50)] mb-2">
        Schedule
      </h1>
      <p className="text-[var(--color-moon-200)] mb-2 text-sm">
        June 12–13, 2027 · Torrance High School · All times Pacific
      </p>
      <div className="mb-8 rounded-md border border-[var(--color-hellmouth-700)] bg-[var(--color-hellmouth-950)] px-4 py-3 text-sm text-[var(--color-hellmouth-200)]">
        <strong>Content note:</strong> The 2027 schedule hasn&apos;t been announced yet. The previous schedule (HellmouthCon 2025, June 14–15) is still published below for reference only. Times, rooms, and guests will change.
      </div>
      <ScheduleView events={events} rooms={rooms} />
    </div>
  );
}
