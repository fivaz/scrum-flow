import { weekDays } from '@/app/(dashboard)/schedules/calendar/schedule-form/service';

interface DaysCheckboxesProps {
  value: string[];
  onChange: (_value: string[]) => void;
}

export default function DaysCheckboxes({
  value: selected,
  onChange: setSelected,
}: DaysCheckboxesProps) {
  function handleCheckboxChange(value: string) {
    if (selected.includes(value)) {
      setSelected(selected.filter((day) => day !== value));
    } else {
      setSelected([...selected, value]);
    }
  }

  return weekDays.map(({ label, value }) => (
    <div key={value} className="relative flex items-start">
      <div className="flex items-center h-5">
        <input
          id={value}
          type="checkbox"
          value={value}
          onChange={() => handleCheckboxChange(value)}
          checked={selected.includes(value)}
          className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300 rounded"
        />
        <div className="ml-3 text-sm">
          <label htmlFor={value} className="font-medium text-gray-700">
            {label}
          </label>
        </div>
      </div>
    </div>
  ));
}
