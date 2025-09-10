import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ChevronUp, ChevronDown } from 'lucide-react';

interface DateSliderProps {
  onDateSelect: (date: string) => void;
  selectedDate: string;
}

const DateSlider: React.FC<DateSliderProps> = ({ onDateSelect, selectedDate }) => {
  const [currentWeek, setCurrentWeek] = useState<Date[]>([]);
  const [weekStart, setWeekStart] = useState(new Date());
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [showMonthYearPicker, setShowMonthYearPicker] = useState(false);

  const generateWeek = (startDate: Date) => {
    const week = [];
    const start = new Date(startDate);
    
    for (let i = 0; i < 7; i++) {
      const day = new Date(start);
      day.setDate(start.getDate() + i);
      week.push(day);
    }
    
    return week;
  };

  useEffect(() => {
    if (!selectedDate) return;
  
    const date = new Date(selectedDate);
    const mondayOfWeek = new Date(date);
    mondayOfWeek.setDate(date.getDate() - date.getDay() + 1); // cari Senin minggu itu
  
    setWeekStart(mondayOfWeek);
    setCurrentWeek(generateWeek(mondayOfWeek));
    setCurrentMonth(date.getMonth());
    setCurrentYear(date.getFullYear());
  }, [selectedDate]);
  

  const navigateWeek = (direction: 'prev' | 'next') => {
    const newWeekStart = new Date(weekStart);
    newWeekStart.setDate(weekStart.getDate() + (direction === 'next' ? 7 : -7));
    
    // Update month and year if week crosses month boundary
    setCurrentMonth(newWeekStart.getMonth());
    setCurrentYear(newWeekStart.getFullYear());
    
    setWeekStart(newWeekStart);
    setCurrentWeek(generateWeek(newWeekStart));
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    let newMonth = currentMonth;
    let newYear = currentYear;
    
    if (direction === 'next') {
      newMonth = currentMonth === 11 ? 0 : currentMonth + 1;
      newYear = currentMonth === 11 ? currentYear + 1 : currentYear;
    } else {
      newMonth = currentMonth === 0 ? 11 : currentMonth - 1;
      newYear = currentMonth === 0 ? currentYear - 1 : currentYear;
    }
    
    setCurrentMonth(newMonth);
    setCurrentYear(newYear);
    
    // Update week to first week of new month
    const firstDayOfMonth = new Date(newYear, newMonth, 1);
    const mondayOfWeek = new Date(firstDayOfMonth);
    mondayOfWeek.setDate(firstDayOfMonth.getDate() - firstDayOfMonth.getDay() + 1);
    
    setWeekStart(mondayOfWeek);
    setCurrentWeek(generateWeek(mondayOfWeek));
  };

  const navigateYear = (direction: 'prev' | 'next') => {
    const newYear = direction === 'next' ? currentYear + 1 : currentYear - 1;
    setCurrentYear(newYear);
    
    // Update week to current month of new year
    const firstDayOfMonth = new Date(newYear, currentMonth, 1);
    const mondayOfWeek = new Date(firstDayOfMonth);
    mondayOfWeek.setDate(firstDayOfMonth.getDate() - firstDayOfMonth.getDay() + 1);
    
    setWeekStart(mondayOfWeek);
    setCurrentWeek(generateWeek(mondayOfWeek));
  };
  const formatDateString = (date: Date) => {
    return date.toISOString().split('T')[0];
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isSelected = (date: Date) => {
    return formatDateString(date) === selectedDate;
  };

  const dayNames = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
  const monthNames = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
      {/* Month and Year Navigation */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigateMonth('prev')}
            className="p-1 hover:bg-gray-50 rounded-md transition-colors"
          >
            <ChevronLeft className="w-4 h-4 text-gray-600" />
          </button>
          <button
            onClick={() => setShowMonthYearPicker(!showMonthYearPicker)}
            className="px-3 py-1 hover:bg-gray-50 rounded-md transition-colors"
          >
            <span className="text-sm font-medium text-gray-700">
              {monthNames[currentMonth]}
            </span>
          </button>
          <button
            onClick={() => navigateMonth('next')}
            className="p-1 hover:bg-gray-50 rounded-md transition-colors"
          >
            <ChevronRight className="w-4 h-4 text-gray-600" />
          </button>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigateYear('prev')}
            className="p-1 hover:bg-gray-50 rounded-md transition-colors"
          >
            <ChevronLeft className="w-4 h-4 text-gray-600" />
          </button>
          <span className="text-sm font-medium text-gray-700 min-w-[3rem] text-center">
            {currentYear}
          </span>
          <button
            onClick={() => navigateYear('next')}
            className="p-1 hover:bg-gray-50 rounded-md transition-colors"
          >
            <ChevronRight className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Week Navigation */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => navigateWeek('prev')}
          className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
        
        <div className="text-center flex-1">
          <p className="text-xs text-gray-500">Minggu ini</p>
        </div>
        
        <button
          onClick={() => navigateWeek('next')}
          className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Date Grid */}
      <div className="grid grid-cols-7 gap-2">
        {currentWeek.map((date, index) => (
          <button
            key={index}
            onClick={() => onDateSelect(formatDateString(date))}
            className={`relative p-3 rounded-lg transition-all duration-200 ${
              isSelected(date)
                ? 'bg-emerald-500 text-white shadow-lg transform scale-105'
                : isToday(date)
                ? 'bg-emerald-50 text-emerald-700 border-2 border-emerald-200'
                : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
            }`}
          >
            <div className="text-xs font-medium mb-1">
              {dayNames[index]}
            </div>
            <div className="text-lg font-bold">
              {date.getDate()}
            </div>
            {isToday(date) && !isSelected(date) && (
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full"></div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default DateSlider;